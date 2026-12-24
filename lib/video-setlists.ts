import videoSetlistsData from "@/config/video-setlists.json";
import { isValidYouTubeVideoId } from "@/lib/song-videos";

export type VideoSetlistKind = "concert" | "session" | "medley";

export interface VideoSetlistTrack {
  id: string;
  startSeconds: number;
  endSeconds?: number;
  artistSlug: string | null;
  songSlug: string | null;
  label?: string;
  keyNote?: string;
  note?: string;
  sections?: string[];
}

export interface VideoSetlistConfig {
  slug: string;
  title: string;
  videoId: string;
  kind: VideoSetlistKind;
  channel?: string;
  description?: string;
  leadSeconds?: number;
  tracks: VideoSetlistTrack[];
}

export type VideoSetlistsMap = Record<string, Omit<VideoSetlistConfig, "slug">>;

export const SETLIST_SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function isValidSetlistSlug(slug: unknown): slug is string {
  return typeof slug === "string" && SETLIST_SLUG_REGEX.test(slug);
}

export function slugifySetlistTitle(input: string): string {
  return input
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function formatTimestamp(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const total = Math.floor(seconds);
  const hours = Math.floor(total / 3600);
  const mins = Math.floor((total % 3600) / 60);
  const secs = total % 60;
  if (hours > 0) {
    return `${hours}:${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  }
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function parseTimestampInput(raw: string): number | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;

  if (/^\d+$/.test(trimmed)) {
    const secs = Number(trimmed);
    return Number.isFinite(secs) && secs >= 0 ? Math.floor(secs) : null;
  }

  const parts = trimmed.split(":").map((part) => Number(part));
  if (parts.some((n) => !Number.isFinite(n) || n < 0)) return null;

  if (parts.length === 2) {
    const [mins, secs] = parts;
    return Math.floor(mins * 60 + secs);
  }
  if (parts.length === 3) {
    const [hours, mins, secs] = parts;
    return Math.floor(hours * 3600 + mins * 60 + secs);
  }
  return null;
}

export interface ParsedChapterLine {
  startSeconds: number;
  label: string;
}

/**
 * Parses YouTube description chapter lines like:
 *   "00:00 Intro / Song A"
 *   "1:02:15 - Artist - Song B"
 *   "[03:45] Song C"
 */
export function parseChapterLines(text: string): ParsedChapterLine[] {
  const results: ParsedChapterLine[] = [];
  const lines = text.split(/\r?\n/);

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) continue;

    const match = line.match(
      /^[\[\(]?(\d{1,2}:\d{2}(?::\d{2})?)[\]\)]?\s*[-–—:|•]?\s*(.+)$/,
    );
    if (!match) continue;

    const seconds = parseTimestampInput(match[1]);
    const label = match[2].trim();
    if (seconds !== null && label) {
      results.push({ startSeconds: seconds, label });
    }
  }

  return results.sort((a, b) => a.startSeconds - b.startSeconds);
}

/**
 * Returns the index of the active track for a given playback time,
 * accounting for an optional lead-time offset (in seconds) so chords
 * can switch slightly ahead of transitions.
 */
export function findActiveTrackIndex(
  tracks: Pick<VideoSetlistTrack, "startSeconds" | "endSeconds">[],
  currentTime: number,
  leadSeconds = 0,
): number {
  if (tracks.length === 0) return -1;
  const effectiveTime = currentTime + Math.max(0, leadSeconds);

  let activeIndex = 0;
  for (let i = 0; i < tracks.length; i += 1) {
    if (effectiveTime >= tracks[i].startSeconds) {
      activeIndex = i;
    } else {
      break;
    }
  }
  return activeIndex;
}

/**
 * Computes the effective end time for a track (its explicit endSeconds,
 * the next track's startSeconds, or the video duration).
 */
export function getTrackEndSeconds(
  tracks: Pick<VideoSetlistTrack, "startSeconds" | "endSeconds">[],
  index: number,
  videoDuration = 0,
): number | null {
  const track = tracks[index];
  if (!track) return null;
  if (
    typeof track.endSeconds === "number" &&
    Number.isFinite(track.endSeconds) &&
    track.endSeconds > track.startSeconds
  ) {
    return track.endSeconds;
  }
  const next = tracks[index + 1];
  if (next && next.startSeconds > track.startSeconds) {
    return next.startSeconds;
  }
  if (videoDuration > track.startSeconds) {
    return videoDuration;
  }
  return null;
}

export function getYouTubeThumbnailUrl(videoId: string): string {
  return `https://i.ytimg.com/vi/${encodeURIComponent(videoId)}/hqdefault.jpg`;
}

export function sanitizeSetlistTracks(
  tracks: VideoSetlistTrack[],
): VideoSetlistTrack[] {
  return tracks
    .map((track, idx) => {
      const startSeconds = Math.max(0, Math.floor(Number(track.startSeconds) || 0));
      const clean: VideoSetlistTrack = {
        id: track.id?.trim() || `t${idx + 1}`,
        startSeconds,
        artistSlug: track.artistSlug?.trim() || null,
        songSlug: track.songSlug?.trim() || null,
      };
      if (
        typeof track.endSeconds === "number" &&
        Number.isFinite(track.endSeconds) &&
        track.endSeconds > startSeconds
      ) {
        clean.endSeconds = Math.floor(track.endSeconds);
      }
      if (track.label?.trim()) clean.label = track.label.trim();
      if (track.keyNote?.trim()) clean.keyNote = track.keyNote.trim();
      if (track.note?.trim()) clean.note = track.note.trim();
      if (Array.isArray(track.sections)) {
        const sections = track.sections.map((s) => s.trim()).filter(Boolean);
        if (sections.length > 0) clean.sections = sections;
      }
      return clean;
    })
    .sort((a, b) => a.startSeconds - b.startSeconds);
}

export function normalizeVideoSetlistConfig(
  slug: string,
  raw: Omit<VideoSetlistConfig, "slug">,
): VideoSetlistConfig | null {
  if (!isValidSetlistSlug(slug)) return null;
  if (!raw || !isValidYouTubeVideoId(raw.videoId)) return null;
  if (!raw.title || typeof raw.title !== "string") return null;

  const kind: VideoSetlistKind =
    raw.kind === "concert" || raw.kind === "session" || raw.kind === "medley"
      ? raw.kind
      : "concert";

  const leadSeconds =
    typeof raw.leadSeconds === "number" && Number.isFinite(raw.leadSeconds)
      ? Math.max(0, Math.min(10, Math.floor(raw.leadSeconds)))
      : 2;

  return {
    slug,
    title: raw.title.trim(),
    videoId: raw.videoId,
    kind,
    channel: raw.channel?.trim() || undefined,
    description: raw.description?.trim() || undefined,
    leadSeconds,
    tracks: Array.isArray(raw.tracks) ? sanitizeSetlistTracks(raw.tracks) : [],
  };
}

const staticVideoSetlists = videoSetlistsData as VideoSetlistsMap;

export function getAllStaticVideoSetlists(): VideoSetlistConfig[] {
  return Object.entries(staticVideoSetlists)
    .map(([slug, raw]) => normalizeVideoSetlistConfig(slug, raw))
    .filter((item): item is VideoSetlistConfig => item !== null)
    .sort((a, b) => a.title.localeCompare(b.title));
}

export function getStaticVideoSetlist(slug: string): VideoSetlistConfig | null {
  const raw = staticVideoSetlists[slug];
  if (!raw) return null;
  return normalizeVideoSetlistConfig(slug, raw);
}
