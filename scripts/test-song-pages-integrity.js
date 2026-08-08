#!/usr/bin/env node

/**
 * Song Pages Integrity Test
 *
 * Purpose:
 * - Prevent commits when generated navigation data is out of sync with song pages.
 *
 * What it validates:
 * - Every artist directory in app/artists has a page.tsx.
 * - Every song directory in app/artists/[artist] has a page.tsx.
 * - Route parity between filesystem pages and lib/artists-data.ts entries.
 * - Duplicate song href detection in artists-data.ts.
 * - Per-artist song count consistency.
 *
 * Exit behavior:
 * - Exits with code 1 on any mismatch so git hooks/CI can block the commit.
 */

const fs = require("fs");
const path = require("path");

const root = process.cwd();
const artistsDir = path.join(root, "app", "artists");
const artistsDataPath = path.join(root, "lib", "artists-data.ts");

function fail(message) {
  console.error(`❌ ${message}`);
}

function ok(message) {
  console.log(`✅ ${message}`);
}

function readDirNames(dirPath) {
  return fs
    .readdirSync(dirPath, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
}

function loadArtistsData() {
  const content = fs.readFileSync(artistsDataPath, "utf8");
  const match = content.match(
    /export const artistsData: Artist\[] = ([\s\S]*);\s*$/,
  );

  if (!match || !match[1]) {
    throw new Error(
      "Could not parse artistsData from lib/artists-data.ts. Regenerate with node scripts/generate-artists-data.js",
    );
  }

  try {
    return JSON.parse(match[1]);
  } catch (error) {
    throw new Error(
      `artists-data.ts has invalid JSON payload: ${error instanceof Error ? error.message : String(error)}`,
    );
  }
}

function main() {
  const errors = [];

  if (!fs.existsSync(artistsDir)) {
    fail("Directory app/artists does not exist");
    process.exit(1);
  }

  if (!fs.existsSync(artistsDataPath)) {
    fail("File lib/artists-data.ts does not exist");
    process.exit(1);
  }

  const artistSlugs = readDirNames(artistsDir);
  const filesystemRoutes = [];
  const filesystemByArtist = new Map();

  for (const artistSlug of artistSlugs) {
    const artistPath = path.join(artistsDir, artistSlug);
    const artistPagePath = path.join(artistPath, "page.tsx");

    if (!fs.existsSync(artistPagePath)) {
      errors.push(`Missing artist page: app/artists/${artistSlug}/page.tsx`);
    }

    const songSlugs = readDirNames(artistPath).filter(
      (name) => name !== "processed",
    );
    const songRoutes = [];

    for (const songSlug of songSlugs) {
      const songPagePath = path.join(artistPath, songSlug, "page.tsx");

      if (!fs.existsSync(songPagePath)) {
        errors.push(
          `Missing song page file: app/artists/${artistSlug}/${songSlug}/page.tsx`,
        );
        continue;
      }

      const href = `/artists/${artistSlug}/${songSlug}`;
      filesystemRoutes.push(href);
      songRoutes.push(href);
    }

    filesystemByArtist.set(artistSlug, songRoutes);
  }

  let artistsData;
  try {
    artistsData = loadArtistsData();
  } catch (error) {
    fail(error instanceof Error ? error.message : String(error));
    process.exit(1);
  }

  const dataRoutes = [];
  const dataByArtist = new Map();
  const dataHrefCounts = new Map();

  for (const artist of artistsData) {
    if (
      !artist ||
      typeof artist.id !== "string" ||
      !Array.isArray(artist.songs)
    ) {
      errors.push("artists-data.ts contains malformed artist entries");
      continue;
    }

    const artistRoutes = [];
    for (const song of artist.songs) {
      if (!song || typeof song.href !== "string") {
        errors.push(`Malformed song entry under artist ${artist.id}`);
        continue;
      }

      if (!/^\/artists\/[^/]+\/[^/]+$/.test(song.href)) {
        errors.push(
          `Invalid song href format in artists-data.ts: ${song.href}`,
        );
      }

      dataRoutes.push(song.href);
      artistRoutes.push(song.href);
      dataHrefCounts.set(song.href, (dataHrefCounts.get(song.href) || 0) + 1);
    }

    dataByArtist.set(artist.id, artistRoutes);
  }

  const duplicateRoutes = [...dataHrefCounts.entries()]
    .filter(([, count]) => count > 1)
    .map(([href, count]) => `${href} appears ${count} times`);

  if (duplicateRoutes.length > 0) {
    errors.push(
      `Duplicate song hrefs in artists-data.ts: ${duplicateRoutes.join(", ")}`,
    );
  }

  const fsSet = new Set(filesystemRoutes);
  const dataSet = new Set(dataRoutes);

  const missingInData = filesystemRoutes.filter((href) => !dataSet.has(href));
  const extraInData = dataRoutes.filter((href) => !fsSet.has(href));

  if (missingInData.length > 0) {
    errors.push(
      `Song pages exist in filesystem but are missing in artists-data.ts: ${missingInData.join(", ")}`,
    );
  }

  if (extraInData.length > 0) {
    errors.push(
      `artists-data.ts contains songs with no page.tsx in app/artists: ${extraInData.join(", ")}`,
    );
  }

  const allArtistSlugs = new Set([
    ...filesystemByArtist.keys(),
    ...dataByArtist.keys(),
  ]);

  for (const artistSlug of allArtistSlugs) {
    const fsCount = (filesystemByArtist.get(artistSlug) || []).length;
    const dataCount = (dataByArtist.get(artistSlug) || []).length;

    if (fsCount !== dataCount) {
      errors.push(
        `Song count mismatch for artist ${artistSlug}: filesystem=${fsCount}, artists-data.ts=${dataCount}`,
      );
    }
  }

  console.log("\n🎵 Song Pages Integrity Check");
  console.log("----------------------------------------");
  console.log(`Artists scanned: ${artistSlugs.length}`);
  console.log(`Song routes in filesystem: ${filesystemRoutes.length}`);
  console.log(`Song routes in artists-data.ts: ${dataRoutes.length}`);

  if (errors.length > 0) {
    console.error("\nIntegrity check failed with the following issues:");
    for (const error of errors) {
      console.error(`- ${error}`);
    }

    console.error(
      "\nSuggested fix: run node scripts/generate-artists-data.js and verify missing page.tsx files.",
    );
    process.exit(1);
  }

  ok("All artist/song pages and navigation data are in sync.");
}

main();
