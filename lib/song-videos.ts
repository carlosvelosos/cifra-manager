import songVideosData from "@/config/song-videos.json";

export interface SongVideoConfig {
  videoId: string;
  startSeconds?: number;
}

export type SongVideosMap = Record<string, SongVideoConfig>;

export type YouTubeEmbedMode = "account" | "privacy";

export const YOUTUBE_VIDEO_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;

const YOUTUBE_HOSTS = new Set([
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "music.youtube.com",
  "youtube-nocookie.com",
  "www.youtube-nocookie.com",
]);

export function songVideoKey(artistSlug: string, songSlug: string): string {
  return `${artistSlug}/${songSlug}`;
}

export function isValidYouTubeVideoId(value: unknown): value is string {
  return typeof value === "string" && YOUTUBE_VIDEO_ID_REGEX.test(value);
}

/**
 * Parses YouTube time parameters like "90", "90s", "1m30s", "1h2m3s".
 */
export function parseYouTubeTimeParam(raw: string | null): number | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim().toLowerCase();
  if (!trimmed) return undefined;

  if (/^\d+$/.test(trimmed)) {
    const secs = Number(trimmed);
    return Number.isFinite(secs) && secs > 0 ? Math.floor(secs) : undefined;
  }

  const match = trimmed.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/);
  if (!match) return undefined;

  const hours = match[1] ? Number(match[1]) : 0;
  const minutes = match[2] ? Number(match[2]) : 0;
  const seconds = match[3] ? Number(match[3]) : 0;
  const total = hours * 3600 + minutes * 60 + seconds;
  return total > 0 ? total : undefined;
}

/**
 * Accepts any common YouTube URL format or a bare 11-character video ID.
 */
export function parseYouTubeInput(input: string): SongVideoConfig | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  if (YOUTUBE_VIDEO_ID_REGEX.test(trimmed)) {
    return { videoId: trimmed };
  }

  let parsed: URL;
  try {
    parsed = new URL(
      /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`,
    );
  } catch {
    return null;
  }

  const host = parsed.hostname.toLowerCase();
  const pathParts = parsed.pathname.split("/").filter(Boolean);
  let videoId: string | null = null;

  if (host === "youtu.be") {
    videoId = pathParts[0] ?? null;
  } else if (YOUTUBE_HOSTS.has(host)) {
    if (parsed.pathname === "/watch" || parsed.pathname === "/watch/") {
      videoId = parsed.searchParams.get("v");
    } else if (
      pathParts.length >= 2 &&
      (pathParts[0] === "embed" ||
        pathParts[0] === "shorts" ||
        pathParts[0] === "live" ||
        pathParts[0] === "v")
    ) {
      videoId = pathParts[1];
    }
  }

  if (!videoId || !YOUTUBE_VIDEO_ID_REGEX.test(videoId)) {
    return null;
  }

  const startSeconds =
    parseYouTubeTimeParam(parsed.searchParams.get("t")) ??
    parseYouTubeTimeParam(parsed.searchParams.get("start"));

  return startSeconds ? { videoId, startSeconds } : { videoId };
}

const staticSongVideos = songVideosData as SongVideosMap;

export function getSongVideo(
  artistSlug: string,
  songSlug: string,
): SongVideoConfig | null {
  const entry = staticSongVideos[songVideoKey(artistSlug, songSlug)];
  if (!entry || !isValidYouTubeVideoId(entry.videoId)) {
    return null;
  }
  return entry;
}

export function getYouTubeEmbedHost(mode: YouTubeEmbedMode): string {
  return mode === "privacy"
    ? "https://www.youtube-nocookie.com"
    : "https://www.youtube.com";
}

export function getYouTubeWatchUrl(video: SongVideoConfig): string {
  const base = `https://www.youtube.com/watch?v=${encodeURIComponent(video.videoId)}`;
  return video.startSeconds && video.startSeconds > 0
    ? `${base}&t=${Math.floor(video.startSeconds)}s`
    : base;
}

export function getYouTubeSearchUrl(query: string): string {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}
