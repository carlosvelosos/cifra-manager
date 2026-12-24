#!/usr/bin/env node

/**
 * Batch-populates config/song-videos.json for existing songs in app/artists/
 * by searching YouTube and verifying embeddability via YouTube oEmbed.
 *
 * Usage:
 *   node scripts/populate-song-videos.mjs [--limit N] [--concurrency N] [--dry-run] [--overwrite] [--only artist/song]
 */

import * as fs from "node:fs";
import * as path from "node:path";

const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;
const TIMEOUT_MS = 12_000;

const PENALTY_TERMS = [
  "karaoke",
  "playback",
  "aula",
  "como tocar",
  "tutorial",
  "cifra",
  "cifraclub",
  "cifra club",
  "tablatura",
  "violao",
  "cover",
  "react",
  "reacao",
  "slowed",
  "reverb",
  "sped up",
  "8d",
  "nightcore",
  "parodia",
  "backing track",
  "instrumental",
  "acordeon",
  "saxofone",
  "piano cover",
  "guitar cover",
  "bass cover",
  "drum cover",
  "flauta",
  "ukulele",
];

function parseArgs(argv) {
  const opts = {
    limit: Infinity,
    concurrency: 2,
    delayMs: 350,
    dryRun: false,
    overwrite: false,
    only: "",
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--limit") opts.limit = Number(argv[++i]);
    else if (arg === "--concurrency") opts.concurrency = Math.max(1, Number(argv[++i]));
    else if (arg === "--delay") opts.delayMs = Math.max(0, Number(argv[++i]));
    else if (arg === "--dry-run") opts.dryRun = true;
    else if (arg === "--overwrite") opts.overwrite = true;
    else if (arg === "--only") opts.only = argv[++i] || "";
    else throw new Error(`Unknown argument: ${arg}`);
  }
  return opts;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function normalizeText(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function tokenize(value) {
  const stopWords = new Set(["de", "da", "do", "das", "dos", "e", "o", "a", "os", "as", "em", "no", "na", "the", "of", "and"]);
  return normalizeText(value)
    .split(" ")
    .filter((t) => t.length >= 2 && !stopWords.has(t));
}

function slugToTitle(slug) {
  return slug
    .replace(/-[A-G]$/, "")
    .split("-")
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : ""))
    .join(" ");
}

function extractSongQuery(pagePath, artistSlug, songSlug) {
  const fallbackArtist = slugToTitle(artistSlug);
  const fallbackSong = slugToTitle(songSlug);
  try {
    const content = fs.readFileSync(pagePath, "utf8");
    const match = content.match(/const\s+cifra\s*=\s*`([^`\n]{3,140})/);
    if (match) {
      const firstLine = match[1].trim();
      if (
        firstLine.includes(" - ") &&
        !firstLine.includes("<") &&
        !firstLine.includes("[")
      ) {
        const [artistPart, ...songParts] = firstLine.split(" - ");
        const artistName = artistPart.trim() || fallbackArtist;
        const songName = songParts.join(" - ").trim() || fallbackSong;
        return { artistName, songName, query: `${artistName} ${songName}` };
      }
    }
  } catch {
    // Fallback below
  }
  return {
    artistName: fallbackArtist,
    songName: fallbackSong,
    query: `${fallbackArtist} ${fallbackSong}`,
  };
}

function listAllSongs(rootDir) {
  const artistsDir = path.join(rootDir, "app", "artists");
  const songs = [];
  for (const artistEntry of fs.readdirSync(artistsDir, { withFileTypes: true })) {
    if (!artistEntry.isDirectory()) continue;
    const artistSlug = artistEntry.name;
    const artistDir = path.join(artistsDir, artistSlug);
    for (const songEntry of fs.readdirSync(artistDir, { withFileTypes: true })) {
      if (!songEntry.isDirectory()) continue;
      const songSlug = songEntry.name;
      const pagePath = path.join(artistDir, songSlug, "page.tsx");
      if (!fs.existsSync(pagePath)) continue;
      const info = extractSongQuery(pagePath, artistSlug, songSlug);
      songs.push({
        artistSlug,
        songSlug,
        key: `${artistSlug}/${songSlug}`,
        ...info,
      });
    }
  }
  return songs.sort((a, b) => a.key.localeCompare(b.key));
}

function parseDurationSeconds(text) {
  if (!text || typeof text !== "string") return null;
  const parts = text.trim().split(":").map((p) => Number(p));
  if (parts.some((n) => !Number.isFinite(n))) return null;
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  return null;
}

function collectVideoRenderers(node, results = []) {
  if (!node || typeof node !== "object") return results;
  if (Array.isArray(node)) {
    for (const item of node) collectVideoRenderers(item, results);
    return results;
  }
  if (node.videoRenderer && typeof node.videoRenderer === "object") {
    const vr = node.videoRenderer;
    const videoId = vr.videoId;
    if (typeof videoId === "string" && YOUTUBE_ID_REGEX.test(videoId)) {
      const title =
        vr.title?.runs?.map((r) => r.text).join("") ||
        vr.title?.simpleText ||
        "";
      const channel =
        vr.ownerText?.runs?.map((r) => r.text).join("") ||
        vr.longBylineText?.runs?.map((r) => r.text).join("") ||
        "";
      const lengthText = vr.lengthText?.simpleText || "";
      const durationSeconds = parseDurationSeconds(lengthText);
      results.push({ videoId, title, channel, durationSeconds, lengthText });
    }
  }
  for (const val of Object.values(node)) {
    if (val && typeof val === "object") collectVideoRenderers(val, results);
  }
  return results;
}

async function fetchWithTimeout(url, options = {}) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timeout);
  }
}

async function searchYouTube(query) {
  const backoffs = [3000, 8000, 20000];
  let lastError = null;
  const url = `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;

  for (let attempt = 0; attempt <= backoffs.length; attempt += 1) {
    try {
      const res = await fetchWithTimeout(url, {
        headers: {
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36",
          "Accept-Language": "pt-BR,pt;q=0.9,en;q=0.8",
        },
      });

      if (res.status === 429 || res.status === 503) {
        if (attempt < backoffs.length) {
          await sleep(backoffs[attempt]);
          continue;
        }
        throw new Error(`YouTube search HTTP ${res.status}`);
      }
      if (!res.ok) throw new Error(`YouTube search HTTP ${res.status}`);

      const html = await res.text();
      const marker = "var ytInitialData = ";
      const startIdx = html.indexOf(marker);
      if (startIdx === -1) return [];
      const jsonStart = startIdx + marker.length;
      const endIdx = html.indexOf(";</script>", jsonStart);
      if (endIdx === -1) return [];

      const data = JSON.parse(html.slice(jsonStart, endIdx));
      const raw = collectVideoRenderers(data);
      const seen = new Set();
      const deduped = [];
      for (const item of raw) {
        if (!seen.has(item.videoId)) {
          seen.add(item.videoId);
          deduped.push(item);
        }
        if (deduped.length >= 12) break;
      }
      return deduped;
    } catch (err) {
      lastError = err;
      if (attempt < backoffs.length) {
        await sleep(backoffs[attempt]);
      }
    }
  }

  throw lastError || new Error("YouTube search failed");
}

function scoreCandidate(candidate, song) {
  const normTitle = normalizeText(candidate.title);
  const normChannel = normalizeText(candidate.channel);
  const normCombined = `${normTitle} ${normChannel}`;
  const normSong = normalizeText(song.songName);
  const normArtist = normalizeText(song.artistName);
  const isMedley = /pot pourri|pout pourri|medley/.test(normSong);

  // Duration sanity check
  if (candidate.durationSeconds === null) return -100; // livestream or unknown
  if (candidate.durationSeconds < 65) return -80; // short/clip
  const maxDuration = isMedley ? 15 * 60 : 10 * 60;
  if (candidate.durationSeconds > maxDuration) return -60; // full album/compilation

  let score = 0;

  // Song title token match
  const songTokens = tokenize(song.songName);
  if (songTokens.length > 0) {
    const matchedSongTokens = songTokens.filter((t) => normTitle.includes(t));
    const ratio = matchedSongTokens.length / songTokens.length;
    score += ratio * 40;
    if (normTitle.includes(normSong)) score += 15;
  }

  // Artist token match (in title or channel)
  const artistTokens = tokenize(song.artistName);
  if (artistTokens.length > 0) {
    const matchedArtistTokens = artistTokens.filter((t) => normCombined.includes(t));
    if (matchedArtistTokens.length === 0) {
      score -= 30;
    } else {
      score += (matchedArtistTokens.length / artistTokens.length) * 25;
    }
  }

  // Official / Topic channel bonus
  if (/ - topic$/i.test(candidate.channel.trim())) {
    score += 22;
  } else if (artistTokens.length > 0 && artistTokens.every((t) => normChannel.includes(t))) {
    score += 14;
  }

  if (/\b(official|oficial|audio|clipe oficial|video oficial)\b/.test(normTitle)) {
    score += 8;
  }

  // Penalize covers, tutorials, karaoke, etc. (unless the song name itself contains the term)
  for (const term of PENALTY_TERMS) {
    if (normTitle.includes(term) && !normSong.includes(term) && !normArtist.includes(term)) {
      score -= 35;
    }
  }

  // Slight preference for typical song length (2–6 min)
  if (candidate.durationSeconds >= 120 && candidate.durationSeconds <= 390) {
    score += 4;
  }

  return score;
}

async function isEmbeddable(videoId) {
  try {
    const res = await fetchWithTimeout(
      `https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=${videoId}&format=json`,
    );
    return res.ok;
  } catch {
    return false;
  }
}

function atomicWrite(filePath, content) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const tmp = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmp, content, "utf8");
  try {
    fs.renameSync(tmp, filePath);
  } catch {
    fs.writeFileSync(filePath, content, "utf8");
    fs.rmSync(tmp, { force: true });
  }
}

function saveConfig(configPath, config) {
  const sorted = Object.fromEntries(
    Object.entries(config).sort(([a], [b]) => a.localeCompare(b)),
  );
  atomicWrite(configPath, `${JSON.stringify(sorted, null, 2)}\n`);
}

async function resolveBestVideo(song) {
  const candidates = await searchYouTube(song.query);
  if (candidates.length === 0) return null;

  const ranked = candidates
    .map((c, index) => ({
      ...c,
      score: scoreCandidate(c, song) - index * 0.5,
    }))
    .sort((a, b) => b.score - a.score);

  for (const candidate of ranked.slice(0, 6)) {
    if (candidate.score < 5) continue;
    const ok = await isEmbeddable(candidate.videoId);
    if (ok) {
      return candidate;
    }
  }

  // Fallback: try top 3 embeddable candidates even with lower score
  for (const candidate of ranked.slice(0, 3)) {
    if (candidate.durationSeconds !== null && candidate.durationSeconds >= 60) {
      const ok = await isEmbeddable(candidate.videoId);
      if (ok) {
        return { ...candidate, lowConfidence: true };
      }
    }
  }

  return null;
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const rootDir = process.cwd();
  const configPath = path.join(rootDir, "config", "song-videos.json");

  const config = fs.existsSync(configPath)
    ? JSON.parse(fs.readFileSync(configPath, "utf8"))
    : {};

  let songs = listAllSongs(rootDir);
  if (opts.only) {
    songs = songs.filter((s) => s.key === opts.only);
  } else if (!opts.overwrite) {
    songs = songs.filter((s) => !config[s.key]);
  }
  if (Number.isFinite(opts.limit)) {
    songs = songs.slice(0, opts.limit);
  }

  console.log(
    `🎵 Processing ${songs.length} song(s) (concurrency=${opts.concurrency}, dryRun=${opts.dryRun})`,
  );

  let completed = 0;
  let added = 0;
  const failed = [];
  const lowConfidence = [];
  let cursor = 0;

  async function worker() {
    while (true) {
      const idx = cursor;
      cursor += 1;
      if (idx >= songs.length) return;
      const song = songs[idx];

      try {
        const best = await resolveBestVideo(song);
        completed += 1;

        if (best) {
          if (!opts.dryRun) {
            config[song.key] = { videoId: best.videoId };
          }
          added += 1;
          if (best.lowConfidence || best.score < 30) {
            lowConfidence.push({
              key: song.key,
              query: song.query,
              videoId: best.videoId,
              title: best.title,
              channel: best.channel,
              score: Math.round(best.score),
            });
          }
          if (opts.dryRun) {
            console.log(
              `[DRY] ${song.key} -> ${best.videoId} (${best.lengthText}, score=${Math.round(best.score)}) "${best.title}" [${best.channel}]`,
            );
          }
        } else {
          failed.push({ key: song.key, query: song.query });
          console.warn(`⚠️  No embeddable match: ${song.key} ("${song.query}")`);
        }

        if (!opts.dryRun && completed % 10 === 0) {
          saveConfig(configPath, config);
          console.log(
            `💾 Progress: ${completed}/${songs.length} processed (${added} matched, ${failed.length} missed)`,
          );
        }
        if (opts.delayMs > 0) {
          await sleep(opts.delayMs);
        }
      } catch (err) {
        completed += 1;
        failed.push({
          key: song.key,
          query: song.query,
          error: err instanceof Error ? err.message : String(err),
        });
        console.warn(`❌ Error on ${song.key}: ${err instanceof Error ? err.message : err}`);
      }
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(opts.concurrency, songs.length || 1) }, () => worker()),
  );

  if (!opts.dryRun) {
    saveConfig(configPath, config);
  }

  console.log("\n📊 Summary:");
  console.log(`   Total processed: ${completed}`);
  console.log(`   Matched:         ${added}`);
  console.log(`   Missed:          ${failed.length}`);
  console.log(`   Low confidence:  ${lowConfidence.length}`);
  console.log(`   Total in config: ${Object.keys(config).length}`);

  if (failed.length > 0) {
    console.log("\n❌ Missed songs:");
    for (const item of failed) {
      console.log(`   - ${item.key} ("${item.query}")${item.error ? ` — ${item.error}` : ""}`);
    }
  }
  if (lowConfidence.length > 0 && lowConfidence.length <= 30) {
    console.log("\n⚠️  Low-confidence matches to spot-check:");
    for (const item of lowConfidence) {
      console.log(
        `   - ${item.key} -> ${item.videoId} (score=${item.score}) "${item.title}" [${item.channel}]`,
      );
    }
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
