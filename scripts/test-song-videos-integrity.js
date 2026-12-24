#!/usr/bin/env node

/**
 * Validates config/song-videos.json against app/artists filesystem
 * and verifies every YouTube videoId and optional startSeconds.
 */

const assert = require("assert");
const fs = require("fs");
const path = require("path");

const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;

function run() {
  const root = process.cwd();
  const configPath = path.join(root, "config", "song-videos.json");
  const artistsRoot = path.join(root, "app", "artists");

  assert.ok(fs.existsSync(configPath), "config/song-videos.json must exist");
  const config = JSON.parse(fs.readFileSync(configPath, "utf8"));
  assert.ok(
    config && typeof config === "object" && !Array.isArray(config),
    "config/song-videos.json must be a JSON object",
  );

  const fsSongs = new Set();
  for (const artistEntry of fs.readdirSync(artistsRoot, { withFileTypes: true })) {
    if (!artistEntry.isDirectory()) continue;
    const artistDir = path.join(artistsRoot, artistEntry.name);
    for (const songEntry of fs.readdirSync(artistDir, { withFileTypes: true })) {
      if (!songEntry.isDirectory()) continue;
      if (fs.existsSync(path.join(artistDir, songEntry.name, "page.tsx"))) {
        fsSongs.add(`${artistEntry.name}/${songEntry.name}`);
      }
    }
  }

  const staleKeys = [];
  const invalidEntries = [];

  for (const [key, value] of Object.entries(config)) {
    if (!fsSongs.has(key)) {
      staleKeys.push(key);
    }
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      invalidEntries.push(`${key}: entry must be an object`);
      continue;
    }
    if (typeof value.videoId !== "string" || !YOUTUBE_ID_REGEX.test(value.videoId)) {
      invalidEntries.push(`${key}: invalid videoId "${value.videoId}"`);
    }
    if (
      value.startSeconds !== undefined &&
      (typeof value.startSeconds !== "number" ||
        !Number.isFinite(value.startSeconds) ||
        value.startSeconds < 0)
    ) {
      invalidEntries.push(`${key}: invalid startSeconds "${value.startSeconds}"`);
    }
  }

  assert.deepStrictEqual(
    staleKeys,
    [],
    `Stale song keys in config/song-videos.json: ${staleKeys.join(", ")}`,
  );
  assert.deepStrictEqual(
    invalidEntries,
    [],
    `Invalid entries in config/song-videos.json: ${invalidEntries.join("; ")}`,
  );

  console.log(
    `✅ Song videos integrity passed: ${Object.keys(config).length} linked video(s) across ${fsSongs.size} songs.`,
  );
}

run();
