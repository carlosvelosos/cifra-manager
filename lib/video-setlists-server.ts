import * as fs from "node:fs";
import * as path from "node:path";
import {
  extractFirstChords,
  filterCifraSections,
  loadSongForDisplay,
} from "@/lib/songs-data";
import {
  isValidSetlistSlug,
  normalizeVideoSetlistConfig,
  sanitizeSetlistTracks,
  type VideoSetlistConfig,
  type VideoSetlistsMap,
  type VideoSetlistTrack,
} from "@/lib/video-setlists";
import type { CifraStructure } from "@/lib/types/cifra-types";

export interface ResolvedTrackSong {
  title: string;
  artistSlug: string;
  songSlug: string;
  cifraData: CifraStructure;
  columnCountOverride: 1 | 2 | 3 | 4 | null;
  availableSections: string[];
  firstChords: string[];
}

export interface ResolvedVideoSetlistTrack extends VideoSetlistTrack {
  song: ResolvedTrackSong | null;
}

export interface ResolvedVideoSetlist extends Omit<VideoSetlistConfig, "tracks"> {
  tracks: ResolvedVideoSetlistTrack[];
}

const CONFIG_PATH = path.join(process.cwd(), "config", "video-setlists.json");

function atomicWrite(filePath: string, content: string): void {
  const dir = path.dirname(filePath);
  fs.mkdirSync(dir, { recursive: true });
  const tempPath = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  try {
    fs.writeFileSync(tempPath, content, "utf8");
    fs.renameSync(tempPath, filePath);
  } finally {
    if (fs.existsSync(tempPath)) {
      fs.rmSync(tempPath, { force: true });
    }
  }
}

export function readVideoSetlistsMapServer(): VideoSetlistsMap {
  if (!fs.existsSync(CONFIG_PATH)) {
    return {};
  }
  try {
    const raw = fs.readFileSync(CONFIG_PATH, "utf8");
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }
    return parsed as VideoSetlistsMap;
  } catch {
    return {};
  }
}

export function getAllVideoSetlistsServer(): VideoSetlistConfig[] {
  const map = readVideoSetlistsMapServer();
  return Object.entries(map)
    .map(([slug, entry]) => normalizeVideoSetlistConfig(slug, entry))
    .filter((item): item is VideoSetlistConfig => item !== null)
    .sort((a, b) => a.title.localeCompare(b.title));
}

export function getVideoSetlistServer(slug: string): VideoSetlistConfig | null {
  if (!isValidSetlistSlug(slug)) return null;
  const map = readVideoSetlistsMapServer();
  const entry = map[slug];
  if (!entry) return null;
  return normalizeVideoSetlistConfig(slug, entry);
}

export function loadResolvedVideoSetlist(
  slug: string,
): ResolvedVideoSetlist | null {
  const config = getVideoSetlistServer(slug);
  if (!config) return null;

  const resolvedTracks: ResolvedVideoSetlistTrack[] = config.tracks.map(
    (track) => {
      if (!track.artistSlug || !track.songSlug) {
        return { ...track, song: null };
      }

      const loaded = loadSongForDisplay(track.artistSlug, track.songSlug);
      if (!loaded) {
        return { ...track, song: null };
      }

      const availableSections = loaded.cifraData.sections
        .map((s) => s.name?.trim() || "")
        .filter(Boolean);

      const effectiveCifra = filterCifraSections(
        loaded.cifraData,
        track.sections,
      );

      return {
        ...track,
        song: {
          title: loaded.title,
          artistSlug: loaded.artistSlug,
          songSlug: loaded.songSlug,
          cifraData: effectiveCifra,
          columnCountOverride: loaded.columnCountOverride,
          availableSections: Array.from(new Set(availableSections)),
          firstChords: extractFirstChords(effectiveCifra, 3),
        },
      };
    },
  );

  return {
    ...config,
    tracks: resolvedTracks,
  };
}

export function writeVideoSetlistConfig(config: VideoSetlistConfig): VideoSetlistConfig {
  const normalized = normalizeVideoSetlistConfig(config.slug, {
    title: config.title,
    videoId: config.videoId,
    kind: config.kind,
    channel: config.channel,
    description: config.description,
    leadSeconds: config.leadSeconds,
    tracks: sanitizeSetlistTracks(config.tracks),
  });

  if (!normalized) {
    throw new Error("Invalid video setlist configuration");
  }

  const current = readVideoSetlistsMapServer();
  const { slug, ...rest } = normalized;
  current[slug] = rest;

  const sorted = Object.fromEntries(
    Object.entries(current).sort(([a], [b]) => a.localeCompare(b)),
  );
  atomicWrite(CONFIG_PATH, `${JSON.stringify(sorted, null, 2)}\n`);
  return normalized;
}

export function deleteVideoSetlistConfig(slug: string): boolean {
  if (!isValidSetlistSlug(slug)) return false;
  const current = readVideoSetlistsMapServer();
  if (!(slug in current)) return false;
  delete current[slug];
  const sorted = Object.fromEntries(
    Object.entries(current).sort(([a], [b]) => a.localeCompare(b)),
  );
  atomicWrite(CONFIG_PATH, `${JSON.stringify(sorted, null, 2)}\n`);
  return true;
}
