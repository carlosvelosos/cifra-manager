import * as fs from "node:fs";
import * as path from "node:path";
import { convertToStructure } from "@/lib/parsers/cifra-converter";
import { getSongColumnOverride } from "@/lib/song-layout-config";
import type { CifraStructure, LyricsBlock } from "@/lib/types/cifra-types";

export interface SongDataRecord {
  title: string;
  artistSlug: string;
  songSlug: string;
  url: string;
  cifra: string;
}

export interface LoadedSongForDisplay {
  title: string;
  artistSlug: string;
  songSlug: string;
  url: string;
  cifraData: CifraStructure;
  columnCountOverride: 1 | 2 | 3 | 4 | null;
}

const SLUG_REGEX = /^[a-zA-Z0-9]+(?:-[a-zA-Z0-9]+)*$/;

export function isValidSongSlug(slug: string): boolean {
  return SLUG_REGEX.test(slug);
}

export function getSongDataFilePath(
  artistSlug: string,
  songSlug: string,
  dataDir = path.join(process.cwd(), "data", "songs"),
): string {
  if (!isValidSongSlug(artistSlug) || !isValidSongSlug(songSlug)) {
    throw new Error(`Invalid song slug pair: ${artistSlug}/${songSlug}`);
  }
  return path.join(dataDir, artistSlug, `${songSlug}.json`);
}

export function splitRawCifra(rawCifra: string): {
  title: string;
  mainCifra: string;
} {
  const normalized = rawCifra.replace(/\r\n/g, "\n");
  const [title, ...restOfCifra] = normalized.split("\n\n");
  const chordsSectionIndex = restOfCifra.findIndex((line) =>
    line.includes("----------------- Acordes -----------------"),
  );
  const mainCifra =
    chordsSectionIndex === -1
      ? restOfCifra.join("\n\n")
      : restOfCifra.slice(0, chordsSectionIndex).join("\n\n");

  return {
    title: title || "",
    mainCifra: mainCifra || "",
  };
}

export function parseSongRecordToCifra(record: SongDataRecord): {
  title: string;
  cifraData: CifraStructure;
} {
  const { title, mainCifra } = splitRawCifra(record.cifra);
  const effectiveTitle = record.title || title;
  const cifraData = convertToStructure(
    mainCifra,
    effectiveTitle,
    record.url || "",
  );
  return {
    title: effectiveTitle,
    cifraData,
  };
}

export function loadSongRecord(
  artistSlug: string,
  songSlug: string,
  dataDir = path.join(process.cwd(), "data", "songs"),
): SongDataRecord | null {
  if (!isValidSongSlug(artistSlug) || !isValidSongSlug(songSlug)) {
    return null;
  }
  const filePath = path.join(dataDir, artistSlug, `${songSlug}.json`);
  if (!fs.existsSync(filePath)) {
    return null;
  }
  try {
    const raw = fs.readFileSync(filePath, "utf8");
    const parsed = JSON.parse(raw) as Partial<SongDataRecord>;
    if (typeof parsed.cifra !== "string") {
      return null;
    }
    return {
      title: typeof parsed.title === "string" ? parsed.title : "",
      artistSlug,
      songSlug,
      url: typeof parsed.url === "string" ? parsed.url : "",
      cifra: parsed.cifra,
    };
  } catch {
    return null;
  }
}

export function loadSongForDisplay(
  artistSlug: string,
  songSlug: string,
  dataDir = path.join(process.cwd(), "data", "songs"),
): LoadedSongForDisplay | null {
  const record = loadSongRecord(artistSlug, songSlug, dataDir);
  if (!record) return null;

  const { title, cifraData } = parseSongRecordToCifra(record);
  return {
    title,
    artistSlug,
    songSlug,
    url: record.url,
    cifraData,
    columnCountOverride: getSongColumnOverride(artistSlug, songSlug),
  };
}

function normalizeSectionName(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[\[\]()]/g, "")
    .trim()
    .toLowerCase();
}

/**
 * Filters a CifraStructure down to only sections matching the requested names
 * (case- and accent-insensitive substring match). Falls back to full cifraData
 * if no sections match so a medley track never renders blank.
 */
export function filterCifraSections(
  cifraData: CifraStructure,
  sections?: string[],
): CifraStructure {
  if (!sections || sections.length === 0) {
    return cifraData;
  }

  const wanted = sections
    .map(normalizeSectionName)
    .filter(Boolean);

  if (wanted.length === 0) {
    return cifraData;
  }

  const filtered = cifraData.sections.filter((section) => {
    const sectionLabel = normalizeSectionName(section.name || section.type || "");
    if (!sectionLabel) return false;
    return wanted.some(
      (target) =>
        sectionLabel === target ||
        sectionLabel.includes(target) ||
        target.includes(sectionLabel),
    );
  });

  if (filtered.length === 0) {
    return cifraData;
  }

  return {
    ...cifraData,
    sections: filtered,
  };
}

/**
 * Extracts the first N unique chord names in appearance order from a CifraStructure
 * (useful for "Next up: Song B — starts on Dm, Am" previews).
 */
export function extractFirstChords(
  cifraData: CifraStructure,
  limit = 3,
): string[] {
  const result: string[] = [];
  const seen = new Set<string>();

  for (const section of cifraData.sections) {
    for (const block of section.content) {
      if (block.type === "lyrics") {
        const lyrics = block.data as LyricsBlock;
        for (const line of lyrics.lines) {
          for (const chordPos of line.chords) {
            const name = chordPos.chord.trim();
            if (name && !seen.has(name)) {
              seen.add(name);
              result.push(name);
              if (result.length >= limit) return result;
            }
          }
        }
      }
    }
  }

  if (result.length === 0 && cifraData.chords.length > 0) {
    return cifraData.chords.slice(0, limit).map((c) => c.name);
  }

  return result;
}
