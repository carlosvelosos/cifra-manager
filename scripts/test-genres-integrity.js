#!/usr/bin/env node

/**
 * Validates config/genres.json against app/artists filesystem.
 */

const assert = require("assert");
const fs = require("fs");
const path = require("path");

function run() {
  const root = process.cwd();
  const configPath = path.join(root, "config", "genres.json");
  const artistsRoot = path.join(root, "app", "artists");

  const config = JSON.parse(fs.readFileSync(configPath, "utf8"));
  assert.ok(Array.isArray(config.genres) && config.genres.length > 0, "genres array must be non-empty");

  const validGenreIds = new Set(config.genres.map((g) => g.id));

  // Scan filesystem artists & songs
  const fsArtists = new Set(
    fs
      .readdirSync(artistsRoot, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => d.name),
  );

  const fsSongs = new Set();
  for (const artistSlug of fsArtists) {
    const artistDir = path.join(artistsRoot, artistSlug);
    const songs = fs
      .readdirSync(artistDir, { withFileTypes: true })
      .filter((d) => d.isDirectory());
    for (const song of songs) {
      fsSongs.add(`/artists/${artistSlug}/${song.name}`);
    }
  }

  const missingArtists = [];
  for (const artistSlug of fsArtists) {
    const genres = config.artistGenres?.[artistSlug];
    if (!Array.isArray(genres) || genres.length === 0) {
      missingArtists.push(artistSlug);
    }
  }

  const staleArtists = [];
  const invalidArtistGenres = [];
  for (const [artistSlug, genres] of Object.entries(config.artistGenres || {})) {
    if (!fsArtists.has(artistSlug)) {
      staleArtists.push(artistSlug);
    }
    for (const genreId of genres) {
      if (!validGenreIds.has(genreId)) {
        invalidArtistGenres.push(`${artistSlug}: ${genreId}`);
      }
    }
  }

  const staleSongs = [];
  const invalidSongGenres = [];
  for (const [songHref, genres] of Object.entries(config.songGenreOverrides || {})) {
    if (!fsSongs.has(songHref)) {
      staleSongs.push(songHref);
    }
    for (const genreId of genres) {
      if (!validGenreIds.has(genreId)) {
        invalidSongGenres.push(`${songHref}: ${genreId}`);
      }
    }
  }

  assert.deepStrictEqual(missingArtists, [], `Unclassified artists: ${missingArtists.join(", ")}`);
  assert.deepStrictEqual(staleArtists, [], `Stale artist slugs in config/genres.json: ${staleArtists.join(", ")}`);
  assert.deepStrictEqual(invalidArtistGenres, [], `Invalid artist genre IDs: ${invalidArtistGenres.join(", ")}`);
  assert.deepStrictEqual(staleSongs, [], `Stale song hrefs in config/genres.json: ${staleSongs.join(", ")}`);
  assert.deepStrictEqual(invalidSongGenres, [], `Invalid song genre IDs: ${invalidSongGenres.join(", ")}`);

  console.log(
    `✅ Genres integrity passed: ${fsArtists.size} artists, ${fsSongs.size} songs, ${validGenreIds.size} genres, 0 unclassified.`,
  );
}

run();
