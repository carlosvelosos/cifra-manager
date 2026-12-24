export const GENRE_IDS = [
  "samba-pagode",
  "sertanejo",
  "pop-rock",
  "forro",
  "axe",
  "mpb",
  "reggae",
] as const;

export type GenreId = (typeof GENRE_IDS)[number];

export type GenreColor =
  | "amber"
  | "emerald"
  | "indigo"
  | "rose"
  | "yellow"
  | "sky"
  | "lime";

export interface GenreDefinition {
  id: GenreId;
  label: string;
  color: GenreColor;
}

export const GENRES: readonly GenreDefinition[] = [
  { id: "samba-pagode", label: "Samba / Pagode", color: "amber" },
  { id: "sertanejo", label: "Sertanejo", color: "emerald" },
  { id: "pop-rock", label: "Pop Rock", color: "indigo" },
  { id: "forro", label: "Forró", color: "rose" },
  { id: "axe", label: "Axé", color: "yellow" },
  { id: "mpb", label: "MPB", color: "sky" },
  { id: "reggae", label: "Reggae", color: "lime" },
] as const;

const GENRE_MAP = new Map<string, GenreDefinition>(
  GENRES.map((genre) => [genre.id, genre]),
);

export const GENRE_COLOR_STYLES: Record<
  GenreColor,
  { badge: string; badgeActive: string; dot: string }
> = {
  amber: {
    badge:
      "bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100",
    badgeActive:
      "bg-amber-600 text-white border-amber-600 hover:bg-amber-700",
    dot: "bg-amber-500",
  },
  emerald: {
    badge:
      "bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100",
    badgeActive:
      "bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700",
    dot: "bg-emerald-500",
  },
  indigo: {
    badge:
      "bg-indigo-50 text-indigo-800 border-indigo-200 hover:bg-indigo-100",
    badgeActive:
      "bg-indigo-600 text-white border-indigo-600 hover:bg-indigo-700",
    dot: "bg-indigo-500",
  },
  rose: {
    badge:
      "bg-rose-50 text-rose-800 border-rose-200 hover:bg-rose-100",
    badgeActive:
      "bg-rose-600 text-white border-rose-600 hover:bg-rose-700",
    dot: "bg-rose-500",
  },
  yellow: {
    badge:
      "bg-yellow-50 text-yellow-800 border-yellow-300 hover:bg-yellow-100",
    badgeActive:
      "bg-yellow-500 text-white border-yellow-500 hover:bg-yellow-600",
    dot: "bg-yellow-500",
  },
  sky: {
    badge:
      "bg-sky-50 text-sky-800 border-sky-200 hover:bg-sky-100",
    badgeActive:
      "bg-sky-600 text-white border-sky-600 hover:bg-sky-700",
    dot: "bg-sky-500",
  },
  lime: {
    badge:
      "bg-lime-50 text-lime-800 border-lime-200 hover:bg-lime-100",
    badgeActive:
      "bg-lime-600 text-white border-lime-600 hover:bg-lime-700",
    dot: "bg-lime-500",
  },
};

export function isGenreId(value: unknown): value is GenreId {
  return typeof value === "string" && GENRE_MAP.has(value);
}

export function getGenreById(id: string): GenreDefinition | undefined {
  return GENRE_MAP.get(id);
}

export function getGenreLabel(id: string): string {
  return GENRE_MAP.get(id)?.label ?? id;
}

export function normalizeText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function matchesGenreQuery(genres: readonly string[], query: string): boolean {
  const normalizedQuery = normalizeText(query);
  if (!normalizedQuery) return false;

  return genres.some((genreId) => {
    const label = getGenreLabel(genreId);
    return (
      normalizeText(genreId).includes(normalizedQuery) ||
      normalizeText(label).includes(normalizedQuery)
    );
  });
}

export interface GenreCount {
  genre: GenreDefinition;
  artistCount: number;
  songCount: number;
}

export function computeGenreCounts<
  TArtist extends { genres: readonly string[]; songs: ReadonlyArray<{ genres: readonly string[] }> },
>(artists: readonly TArtist[]): {
  counts: GenreCount[];
  uncategorizedArtistCount: number;
  uncategorizedSongCount: number;
} {
  const countsMap = new Map<GenreId, { artistCount: number; songCount: number }>(
    GENRES.map((g) => [g.id, { artistCount: 0, songCount: 0 }]),
  );

  let uncategorizedArtistCount = 0;
  let uncategorizedSongCount = 0;

  for (const artist of artists) {
    if (artist.genres.length === 0) {
      uncategorizedArtistCount += 1;
    } else {
      for (const genreId of artist.genres) {
        if (isGenreId(genreId)) {
          countsMap.get(genreId)!.artistCount += 1;
        }
      }
    }

    for (const song of artist.songs) {
      if (song.genres.length === 0) {
        uncategorizedSongCount += 1;
      } else {
        for (const genreId of song.genres) {
          if (isGenreId(genreId)) {
            countsMap.get(genreId)!.songCount += 1;
          }
        }
      }
    }
  }

  return {
    counts: GENRES.map((genre) => ({
      genre,
      artistCount: countsMap.get(genre.id)?.artistCount ?? 0,
      songCount: countsMap.get(genre.id)?.songCount ?? 0,
    })),
    uncategorizedArtistCount,
    uncategorizedSongCount,
  };
}
