import fs from "node:fs";
import path from "node:path";
import {
  isValidYouTubeVideoId,
  songVideoKey,
  type SongVideoConfig,
  type SongVideosMap,
} from "@/lib/song-videos";

const configPath = path.join(process.cwd(), "config", "song-videos.json");

function isValidSongVideoConfig(value: unknown): value is SongVideoConfig {
  if (!value || typeof value !== "object" || Array.isArray(value)) return false;
  const candidate = value as Record<string, unknown>;
  if (!isValidYouTubeVideoId(candidate.videoId)) return false;
  if (
    candidate.startSeconds !== undefined &&
    (typeof candidate.startSeconds !== "number" ||
      !Number.isFinite(candidate.startSeconds) ||
      candidate.startSeconds < 0)
  ) {
    return false;
  }
  return true;
}

export function readSongVideosConfig(): SongVideosMap {
  try {
    const parsed: unknown = JSON.parse(fs.readFileSync(configPath, "utf8"));
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }

    return Object.fromEntries(
      Object.entries(parsed).filter(([, value]) =>
        isValidSongVideoConfig(value),
      ),
    );
  } catch {
    return {};
  }
}

export function getSongVideoServer(
  artistSlug: string,
  songSlug: string,
): SongVideoConfig | null {
  return readSongVideosConfig()[songVideoKey(artistSlug, songSlug)] ?? null;
}

export function writeSongVideoConfig(
  artistSlug: string,
  songSlug: string,
  video: SongVideoConfig | null,
): void {
  if (process.env.NODE_ENV !== "development") {
    throw new Error("Song video configuration updates are only available in development");
  }

  const current = readSongVideosConfig();
  const key = songVideoKey(artistSlug, songSlug);

  if (video === null) {
    delete current[key];
  } else {
    const normalized: SongVideoConfig =
      video.startSeconds && video.startSeconds > 0
        ? {
            videoId: video.videoId,
            startSeconds: Math.floor(video.startSeconds),
          }
        : { videoId: video.videoId };
    current[key] = normalized;
  }

  const sortedEntries = Object.entries(current).sort(([a], [b]) =>
    a.localeCompare(b),
  );
  const serialized = `${JSON.stringify(Object.fromEntries(sortedEntries), null, 2)}\n`;

  fs.mkdirSync(path.dirname(configPath), { recursive: true });
  const temporaryPath = `${configPath}.${process.pid}.tmp`;
  fs.writeFileSync(temporaryPath, serialized, "utf8");

  try {
    fs.renameSync(temporaryPath, configPath);
  } catch {
    // Windows does not always replace an existing destination with rename.
    fs.writeFileSync(configPath, serialized, "utf8");
    fs.rmSync(temporaryPath, { force: true });
  }
}
