import fs from "node:fs";
import path from "node:path";

export const SONG_COLUMN_COUNTS = [1, 2, 3, 4] as const;
export type SongColumnCount = (typeof SONG_COLUMN_COUNTS)[number];
export type SongLayoutOverrides = Record<string, SongColumnCount>;

const configPath = path.join(process.cwd(), "config", "song-layout.json");

function isSongColumnCount(value: unknown): value is SongColumnCount {
  return (
    typeof value === "number" &&
    SONG_COLUMN_COUNTS.includes(value as SongColumnCount)
  );
}

export function songLayoutKey(artistSlug: string, songSlug: string): string {
  return `${artistSlug}/${songSlug}`;
}

export function readSongLayoutOverrides(): SongLayoutOverrides {
  if (process.env.NODE_ENV !== "development") return {};

  try {
    const parsed: unknown = JSON.parse(fs.readFileSync(configPath, "utf8"));
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }

    return Object.fromEntries(
      Object.entries(parsed).filter(([, value]) => isSongColumnCount(value)),
    );
  } catch {
    return {};
  }
}

export function getSongColumnOverride(
  artistSlug: string,
  songSlug: string,
): SongColumnCount | null {
  return readSongLayoutOverrides()[songLayoutKey(artistSlug, songSlug)] ?? null;
}

export function writeSongColumnOverride(
  artistSlug: string,
  songSlug: string,
  columnCount: SongColumnCount | null,
): void {
  if (process.env.NODE_ENV !== "development") {
    throw new Error("Song layout configuration is only available in development");
  }

  const overrides = readSongLayoutOverrides();
  const key = songLayoutKey(artistSlug, songSlug);

  if (columnCount === null) {
    delete overrides[key];
  } else {
    overrides[key] = columnCount;
  }

  fs.mkdirSync(path.dirname(configPath), { recursive: true });
  const temporaryPath = `${configPath}.${process.pid}.tmp`;
  const serialized = `${JSON.stringify(overrides, null, 2)}\n`;
  fs.writeFileSync(temporaryPath, serialized, "utf8");

  try {
    fs.renameSync(temporaryPath, configPath);
  } catch {
    // Windows does not always replace an existing destination with rename.
    fs.writeFileSync(configPath, serialized, "utf8");
    fs.rmSync(temporaryPath, { force: true });
  }
}
