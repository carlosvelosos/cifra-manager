import fs from "node:fs";
import path from "node:path";
import { GENRES, isGenreId, type GenreDefinition, type GenreId } from "@/lib/genres";

export interface GenresConfigFile {
  genres: GenreDefinition[];
  artistGenres: Record<string, GenreId[]>;
  songGenreOverrides: Record<string, GenreId[]>;
}

const configPath = path.join(process.cwd(), "config", "genres.json");

function sanitizeGenreList(value: unknown): GenreId[] {
  if (!Array.isArray(value)) return [];
  const seen = new Set<GenreId>();
  for (const item of value) {
    if (isGenreId(item)) {
      seen.add(item);
    }
  }
  return Array.from(seen);
}

function sortRecordKeys<T>(record: Record<string, T>): Record<string, T> {
  return Object.fromEntries(
    Object.entries(record).sort(([a], [b]) => a.localeCompare(b)),
  );
}

export function readGenresConfig(): GenresConfigFile {
  try {
    const parsed = JSON.parse(fs.readFileSync(configPath, "utf8")) as Partial<GenresConfigFile>;

    const artistGenres: Record<string, GenreId[]> = {};
    if (parsed.artistGenres && typeof parsed.artistGenres === "object") {
      for (const [slug, genres] of Object.entries(parsed.artistGenres)) {
        const clean = sanitizeGenreList(genres);
        if (clean.length > 0) {
          artistGenres[slug] = clean;
        }
      }
    }

    const songGenreOverrides: Record<string, GenreId[]> = {};
    if (parsed.songGenreOverrides && typeof parsed.songGenreOverrides === "object") {
      for (const [href, genres] of Object.entries(parsed.songGenreOverrides)) {
        const clean = sanitizeGenreList(genres);
        if (clean.length > 0) {
          songGenreOverrides[href] = clean;
        }
      }
    }

    return {
      genres: [...GENRES],
      artistGenres: sortRecordKeys(artistGenres),
      songGenreOverrides: sortRecordKeys(songGenreOverrides),
    };
  } catch {
    return {
      genres: [...GENRES],
      artistGenres: {},
      songGenreOverrides: {},
    };
  }
}

export function writeGenresConfig(config: GenresConfigFile): void {
  const normalized: GenresConfigFile = {
    genres: [...GENRES],
    artistGenres: sortRecordKeys(config.artistGenres),
    songGenreOverrides: sortRecordKeys(config.songGenreOverrides),
  };

  fs.mkdirSync(path.dirname(configPath), { recursive: true });
  const tempPath = `${configPath}.${process.pid}.tmp`;
  const serialized = `${JSON.stringify(normalized, null, 2)}\n`;
  fs.writeFileSync(tempPath, serialized, "utf8");

  try {
    fs.renameSync(tempPath, configPath);
  } catch {
    // Windows does not always replace an existing destination with rename.
    fs.writeFileSync(configPath, serialized, "utf8");
    fs.rmSync(tempPath, { force: true });
  }
}

export function updateArtistGenres(artistSlug: string, genres: GenreId[]): GenresConfigFile {
  const config = readGenresConfig();
  const clean = sanitizeGenreList(genres);

  if (clean.length === 0) {
    delete config.artistGenres[artistSlug];
  } else {
    config.artistGenres[artistSlug] = clean;
  }

  writeGenresConfig(config);
  return config;
}

export function updateSongGenreOverride(
  songHref: string,
  genres: GenreId[] | null,
): GenresConfigFile {
  const config = readGenresConfig();

  if (genres === null) {
    delete config.songGenreOverrides[songHref];
  } else {
    const clean = sanitizeGenreList(genres);
    if (clean.length === 0) {
      delete config.songGenreOverrides[songHref];
    } else {
      config.songGenreOverrides[songHref] = clean;
    }
  }

  writeGenresConfig(config);
  return config;
}
