#!/usr/bin/env node

/**
 * Video Setlists Integrity Test
 *
 * Validates config/video-setlists.json:
 * - Valid JSON object keyed by valid slugs
 * - Valid 11-char YouTube videoId on each entry
 * - Tracks have non-negative integer startSeconds and valid song references
 *   (every non-null artistSlug/songSlug exists in data/songs/<artist>/<song>.json)
 */

const fs = require("fs");
const path = require("path");

const root = process.cwd();
const configPath = path.join(root, "config", "video-setlists.json");
const dataSongsDir = path.join(root, "data", "songs");

const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;

function main() {
  if (!fs.existsSync(configPath)) {
    console.error("❌ Missing config/video-setlists.json");
    process.exit(1);
  }

  let data;
  try {
    data = JSON.parse(fs.readFileSync(configPath, "utf8"));
  } catch (err) {
    console.error(`❌ Invalid JSON in config/video-setlists.json: ${err.message}`);
    process.exit(1);
  }

  if (!data || typeof data !== "object" || Array.isArray(data)) {
    console.error("❌ config/video-setlists.json must be a JSON object");
    process.exit(1);
  }

  const errors = [];
  let totalTracks = 0;

  for (const [slug, entry] of Object.entries(data)) {
    if (!SLUG_REGEX.test(slug)) {
      errors.push(`Invalid setlist slug: "${slug}"`);
    }
    if (!entry || typeof entry !== "object") {
      errors.push(`Setlist "${slug}" must be an object`);
      continue;
    }
    if (!entry.title || typeof entry.title !== "string") {
      errors.push(`Setlist "${slug}" is missing a valid title`);
    }
    if (!YOUTUBE_ID_REGEX.test(String(entry.videoId || ""))) {
      errors.push(`Setlist "${slug}" has invalid videoId "${entry.videoId}"`);
    }
    if (!Array.isArray(entry.tracks)) {
      errors.push(`Setlist "${slug}" tracks must be an array`);
      continue;
    }

    for (let i = 0; i < entry.tracks.length; i += 1) {
      totalTracks += 1;
      const track = entry.tracks[i];
      if (
        typeof track.startSeconds !== "number" ||
        !Number.isFinite(track.startSeconds) ||
        track.startSeconds < 0
      ) {
        errors.push(`Setlist "${slug}" track #${i + 1} has invalid startSeconds`);
      }
      if (track.artistSlug || track.songSlug) {
        if (!track.artistSlug || !track.songSlug) {
          errors.push(
            `Setlist "${slug}" track #${i + 1} must set both artistSlug and songSlug or neither`,
          );
        } else {
          const songFile = path.join(
            dataSongsDir,
            track.artistSlug,
            `${track.songSlug}.json`,
          );
          if (!fs.existsSync(songFile)) {
            errors.push(
              `Setlist "${slug}" track #${i + 1} references missing song data: data/songs/${track.artistSlug}/${track.songSlug}.json`,
            );
          }
        }
      }
    }
  }

  if (errors.length > 0) {
    console.error("❌ Video setlists integrity failed:");
    for (const err of errors) console.error(`- ${err}`);
    process.exit(1);
  }

  console.log(
    `✅ Video setlists integrity passed: ${Object.keys(data).length} setlist(s), ${totalTracks} track(s).`,
  );
}

main();
