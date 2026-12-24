#!/usr/bin/env node

/**
 * Extracts title, channel, and chapter timestamps from a YouTube video page
 * (or a local chapters text file) and fuzzy-matches each chapter against
 * existing songs in lib/artists-data.ts.
 *
 * Usage:
 *   node .agents/skills/add-video-setlist/scripts/extract-chapters.mjs "<youtube-url-or-id>" [--chapters-file <path>]
 */

import * as fs from "node:fs";
import * as path from "node:path";

const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;

function extractVideoId(input) {
  const trimmed = String(input || "").trim();
  if (YOUTUBE_ID_REGEX.test(trimmed)) return trimmed;
  try {
    const u = new URL(/^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`);
    if (u.hostname.includes("youtu.be")) {
      const id = u.pathname.split("/").filter(Boolean)[0];
      return YOUTUBE_ID_REGEX.test(id || "") ? id : null;
    }
    const v = u.searchParams.get("v");
    if (YOUTUBE_ID_REGEX.test(v || "")) return v;
    const parts = u.pathname.split("/").filter(Boolean);
    if (parts.length >= 2 && ["embed", "live", "shorts", "v"].includes(parts[0])) {
      return YOUTUBE_ID_REGEX.test(parts[1]) ? parts[1] : null;
    }
  } catch {
    return null;
  }
  return null;
}

function normalizeText(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function slugify(value) {
  return String(value || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function parseTimestamp(raw) {
  const parts = raw.trim().split(":").map(Number);
  if (parts.some((n) => !Number.isFinite(n) || n < 0)) return null;
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  return null;
}

function parseChapterLines(text) {
  const chapters = [];
  for (const rawLine of String(text || "").split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) continue;
    const match = line.match(
      /^[\[\(]?(\d{1,2}:\d{2}(?::\d{2})?)[\]\)]?\s*[-–—:|•]?\s*(.+)$/,
    );
    if (!match) continue;
    const startSeconds = parseTimestamp(match[1]);
    const label = match[2].trim();
    if (startSeconds !== null && label) {
      chapters.push({ startSeconds, label });
    }
  }
  return chapters.sort((a, b) => a.startSeconds - b.startSeconds);
}

function loadLibrarySongs(rootDir) {
  const filePath = path.join(rootDir, "lib", "artists-data.ts");
  const content = fs.readFileSync(filePath, "utf8");
  const match = content.match(/export const artistsData: Artist\[] = ([\s\S]*);\s*$/);
  if (!match) return [];
  const artists = JSON.parse(match[1]);
  const songs = [];
  for (const artist of artists) {
    for (const song of artist.songs || []) {
      const parts = String(song.href || "").split("/").filter(Boolean);
      if (parts.length < 3) continue;
      songs.push({
        artistSlug: parts[1],
        artistName: artist.name,
        songSlug: parts[2],
        songTitle: song.title,
        titleNorm: normalizeText(song.title),
        artistNorm: normalizeText(artist.name),
        searchKey: normalizeText(`${artist.name} ${song.title} ${parts[1]} ${parts[2]}`),
      });
    }
  }
  return songs;
}

function matchSong(label, songs) {
  const norm = normalizeText(label);
  if (!norm) return null;
  let best = null;
  for (const song of songs) {
    let score = 0;
    if (norm === song.titleNorm || norm === `${song.artistNorm} ${song.titleNorm}`) {
      score = 100;
    } else if (norm.includes(song.titleNorm) && song.titleNorm.length >= 4) {
      score = 70 + (norm.includes(song.artistNorm) ? 20 : 0);
    } else if (song.titleNorm.includes(norm) && norm.length >= 4) {
      score = 55;
    } else {
      const tokens = norm.split(" ").filter((t) => t.length >= 3);
      if (tokens.length > 0) {
        const hits = tokens.filter((t) => song.searchKey.includes(t)).length;
        const ratio = hits / tokens.length;
        if (ratio >= 0.7 && hits >= 2) score = Math.round(ratio * 50);
      }
    }
    if (score > 0 && (!best || score > best.score)) {
      best = { song, score };
    }
  }
  return best && best.score >= 50 ? best : null;
}

async function fetchYouTubeInfo(videoId) {
  const url = `https://www.youtube.com/watch?v=${videoId}`;
  const response = await fetch(url, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
      "Accept-Language": "pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7",
    },
  });
  if (!response.ok) {
    throw new Error(`YouTube returned HTTP ${response.status}`);
  }
  const html = await response.text();
  const playerMatch = html.match(/var ytInitialPlayerResponse\s*=\s*(\{[\s\S]*?\});/);
  let title = "";
  let channel = "";
  let description = "";

  if (playerMatch) {
    try {
      const data = JSON.parse(playerMatch[1]);
      title = data?.videoDetails?.title || "";
      channel = data?.videoDetails?.author || "";
      description = data?.videoDetails?.shortDescription || "";
    } catch {
      // Fall back to regex
    }
  }

  if (!title) {
    const tMatch = html.match(/<title>([^<]+)<\/title>/i);
    if (tMatch) title = tMatch[1].replace(/\s*-\s*YouTube\s*$/i, "").trim();
  }

  return { title, channel, description };
}

async function main() {
  const args = process.argv.slice(2);
  let input = "";
  let chaptersFile = "";

  for (let i = 0; i < args.length; i += 1) {
    if (args[i] === "--chapters-file") chaptersFile = args[++i] || "";
    else if (!input) input = args[i];
  }

  const videoId = extractVideoId(input);
  if (!videoId) {
    throw new Error("Provide a valid YouTube URL or 11-character video ID.");
  }

  let title = "";
  let channel = "";
  let chaptersText = "";

  if (chaptersFile) {
    chaptersText = fs.readFileSync(chaptersFile, "utf8");
  }

  try {
    const info = await fetchYouTubeInfo(videoId);
    title = info.title;
    channel = info.channel;
    if (!chaptersText) chaptersText = info.description;
  } catch (err) {
    if (!chaptersFile) {
      throw new Error(`Could not fetch YouTube page: ${err.message}`);
    }
  }

  const chapters = parseChapterLines(chaptersText);
  const songs = loadLibrarySongs(process.cwd());

  const tracks = chapters.map((ch, idx) => {
    const matched = matchSong(ch.label, songs);
    return {
      id: `t${idx + 1}`,
      startSeconds: ch.startSeconds,
      rawLabel: ch.label,
      artistSlug: matched?.song.artistSlug ?? null,
      songSlug: matched?.song.songSlug ?? null,
      matchedTitle: matched
        ? `${matched.song.artistName} - ${matched.song.songTitle}`
        : null,
      matchScore: matched?.score ?? 0,
    };
  });

  console.log(
    JSON.stringify(
      {
        videoId,
        suggestedSlug: slugify(title || videoId),
        title,
        channel,
        tracksFound: tracks.length,
        matchedCount: tracks.filter((t) => t.artistSlug).length,
        tracks,
      },
      null,
      2,
    ),
  );
}

main().catch((err) => {
  console.error(`Error: ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
});
