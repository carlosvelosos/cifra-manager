#!/usr/bin/env node

/**
 * This script generates the artists data file from the file system structure.
 * Run this script whenever you add new artists or songs to keep the data in sync.
 *
 * Usage: node scripts/generate-artists-data.js
 */

const fs = require("fs").promises;
const path = require("path");

const OUTPUT_ENCODING = "utf8";

function logScript(message, details) {
  const prefix = "[create-from-urls][sync][generate-artists-data]";
  if (details !== undefined) {
    console.log(prefix, message, details);
    return;
  }

  console.log(prefix, message);
}

function formatSongTitle(folderName) {
  return folderName
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ")
    .replace(/\s+/g, " ")
    .trim();
}

function formatArtistName(folderName) {
  const artistMap = {
    "zeca-pagodinho": "Zeca Pagodinho",
    revelacao: "Grupo Revelação",
    "almir-sater": "Almir Sater",
    "bruno-e-marrone": "Bruno E Marrone",
    "chitaozinho-e-xororo": "Chitaozinho E Xororo",
    "cristiano-araujo": "Cristiano Araujo",
    "gian-e-giovani": "Gian E Giovani",
    "henrique-e-juliano": "Henrique E Juliano",
    "hugo-e-guilherme": "Hugo E Guilherme",
    "marilia-mendonca": "Marilia Mendonca",
    "matogrosso-e-mathias": "Matogrosso E Mathias",
    "milionario-e-jose-rico": "Milionario E Jose Rico",
    "trio-parada-dura": "Trio Parada Dura",
    "zeze-di-camargo-e-luciano": "Zeze Di Camargo E Luciano",
    "israel-e-rodolffo": "Israel E Rodolffo",
    "charlie-brown-jr": "Charlie Brown Jr",
    cpm22: "Cpm22",
    natiruts: "Natiruts",
  };

  return artistMap[folderName] || formatSongTitle(folderName);
}

function buildArtistsDataFileContent(artists) {
  return `// Static artists data generated from the file system
// This ensures the data is available even in deployed environments
import type { GenreId } from "@/lib/genres";

export interface Song {
  title: string;
  href: string;
  genres: GenreId[];
}

export interface Artist {
  id: string;
  name: string;
  href: string;
  genres: GenreId[];
  songs: Song[];
}

export const artistsData: Artist[] = ${JSON.stringify(artists, null, 2)};`;
}

async function loadGenresConfig() {
  const genresConfigPath = path.join(process.cwd(), "config", "genres.json");
  try {
    const raw = await fs.readFile(genresConfigPath, OUTPUT_ENCODING);
    const parsed = JSON.parse(raw);
    const validIds = new Set(
      Array.isArray(parsed.genres) ? parsed.genres.map((g) => g.id) : [],
    );

    const normalizeList = (list) => {
      if (!Array.isArray(list)) return [];
      const seen = new Set();
      for (const item of list) {
        if (typeof item === "string" && (validIds.size === 0 || validIds.has(item))) {
          seen.add(item);
        }
      }
      return Array.from(seen);
    };

    const artistGenres = {};
    if (parsed.artistGenres && typeof parsed.artistGenres === "object") {
      for (const [slug, list] of Object.entries(parsed.artistGenres)) {
        artistGenres[slug] = normalizeList(list);
      }
    }

    const songGenreOverrides = {};
    if (parsed.songGenreOverrides && typeof parsed.songGenreOverrides === "object") {
      for (const [href, list] of Object.entries(parsed.songGenreOverrides)) {
        songGenreOverrides[href] = normalizeList(list);
      }
    }

    return { artistGenres, songGenreOverrides };
  } catch (error) {
    if (!error || error.code !== "ENOENT") {
      logScript("Warning: failed to read config/genres.json", {
        error: error ? error.message : String(error),
      });
    }
    return { artistGenres: {}, songGenreOverrides: {} };
  }
}

async function writeFileIfChanged(outputPath, nextContent) {
  let currentContent = null;

  try {
    currentContent = await fs.readFile(outputPath, OUTPUT_ENCODING);
    logScript("Read existing output file", {
      outputPath,
      currentBytes: Buffer.byteLength(currentContent, OUTPUT_ENCODING),
    });
  } catch (error) {
    if (!error || error.code !== "ENOENT") {
      throw error;
    }

    logScript("Output file does not exist yet", { outputPath });
  }

  if (currentContent === nextContent) {
    logScript("Skip write because content is unchanged", {
      outputPath,
      nextBytes: Buffer.byteLength(nextContent, OUTPUT_ENCODING),
    });
    return { written: false };
  }

  const tempPath = `${outputPath}.tmp-${process.pid}-${Date.now()}`;
  await fs.writeFile(tempPath, nextContent, OUTPUT_ENCODING);

  try {
    await fs.rename(tempPath, outputPath);
  } catch (error) {
    // On Windows, rename may fail if destination already exists.
    if (error && (error.code === "EEXIST" || error.code === "EPERM")) {
      await fs.unlink(outputPath);
      await fs.rename(tempPath, outputPath);
    } else {
      throw error;
    }
  }

  logScript("Wrote output file", {
    outputPath,
    nextBytes: Buffer.byteLength(nextContent, OUTPUT_ENCODING),
  });
  return { written: true };
}

async function generateArtistsData() {
  try {
    const artistsPath = path.join(process.cwd(), "app", "artists");
    logScript("Start generation", { artistsPath });
    const [{ artistGenres, songGenreOverrides }, artistFolders] = await Promise.all([
      loadGenresConfig(),
      fs.readdir(artistsPath, { withFileTypes: true }),
    ]);
    logScript("Scanned artists directory", {
      directoryEntries: artistFolders.length,
    });

    const unclassifiedArtists = [];

    const artists = await Promise.all(
      artistFolders
        .filter((dirent) => dirent.isDirectory())
        .map(async (artistFolder) => {
          const artistPath = path.join(artistsPath, artistFolder.name);
          const songFolders = await fs.readdir(artistPath, {
            withFileTypes: true,
          });

          const resolvedArtistGenres = artistGenres[artistFolder.name] || [];
          if (resolvedArtistGenres.length === 0) {
            unclassifiedArtists.push(artistFolder.name);
          }

          const songs = songFolders
            .filter((dirent) => dirent.isDirectory())
            .map((songFolder) => {
              const href = `/artists/${artistFolder.name}/${songFolder.name}`;
              const songGenres = songGenreOverrides[href] || resolvedArtistGenres;
              return {
                title: formatSongTitle(songFolder.name),
                href,
                genres: songGenres,
              };
            })
            .sort((a, b) => a.title.localeCompare(b.title));

          return {
            id: artistFolder.name,
            name: formatArtistName(artistFolder.name),
            href: `/artists/${artistFolder.name}`,
            genres: resolvedArtistGenres,
            songs,
          };
        }),
    );

    // Sort artists by name
    artists.sort((a, b) => a.name.localeCompare(b.name));
    if (unclassifiedArtists.length > 0) {
      logScript("Unclassified artists detected", {
        count: unclassifiedArtists.length,
        artists: unclassifiedArtists.sort(),
      });
    }
    logScript("Prepared artists payload", {
      artistCount: artists.length,
      songCount: artists.reduce((sum, artist) => sum + artist.songs.length, 0),
    });

    const fileContent = buildArtistsDataFileContent(artists);
    logScript("Built output content", {
      bytes: Buffer.byteLength(fileContent, OUTPUT_ENCODING),
    });

    const outputPath = path.join(process.cwd(), "lib", "artists-data.ts");
    const { written } = await writeFileIfChanged(outputPath, fileContent);
    const result = {
      success: true,
      written,
      status: written ? "written" : "unchanged",
      artistCount: artists.length,
      songCount: artists.reduce((sum, artist) => sum + artist.songs.length, 0),
    };

    if (require.main === module) {
      console.log(
        written
          ? `✅ Generated artists data file: ${outputPath}`
          : `✅ Artists data file already up to date: ${outputPath}`,
      );
      console.log(`ARTISTS_DATA_STATUS:${result.status}`);
      console.log(`📊 Total artists: ${result.artistCount}`);
      console.log(`🎵 Total songs: ${result.songCount}`);
    }

    return result;
  } catch (error) {
    if (require.main === module) {
      console.error("❌ Error generating artists data:", error);
      process.exit(1);
    }

    throw error;
  }
}

if (require.main === module) {
  generateArtistsData();
}

module.exports = {
  buildArtistsDataFileContent,
  writeFileIfChanged,
  generateArtistsData,
};
