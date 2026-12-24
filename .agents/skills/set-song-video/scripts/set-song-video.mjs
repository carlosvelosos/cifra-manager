#!/usr/bin/env node

/**
 * Sets, replaces, or removes the YouTube practice video for an existing song
 * in config/song-videos.json.
 *
 * Usage:
 *   node .agents/skills/set-song-video/scripts/set-song-video.mjs --artist <slug> --song <slug> --youtube "<url-or-id>" [--start <seconds>]
 *   node .agents/skills/set-song-video/scripts/set-song-video.mjs --route "/artists/<artist>/<song>" --youtube "<url-or-id>"
 *   node .agents/skills/set-song-video/scripts/set-song-video.mjs --artist <slug> --song <slug> --remove
 *   node .agents/skills/set-song-video/scripts/set-song-video.mjs --find "<query>"
 */

import * as fs from "node:fs";
import * as path from "node:path";

const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;
const YOUTUBE_HOSTS = new Set([
  "youtube.com",
  "www.youtube.com",
  "m.youtube.com",
  "music.youtube.com",
  "youtube-nocookie.com",
  "www.youtube-nocookie.com",
]);

function parseArgs(argv) {
  const opts = {
    artist: "",
    song: "",
    route: "",
    youtube: "",
    start: undefined,
    remove: false,
    find: "",
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--artist" || arg === "--artist-slug") opts.artist = argv[++i] || "";
    else if (arg === "--song" || arg === "--song-slug") opts.song = argv[++i] || "";
    else if (arg === "--route" || arg === "--key") opts.route = argv[++i] || "";
    else if (arg === "--youtube" || arg === "--url") opts.youtube = argv[++i] || "";
    else if (arg === "--start") opts.start = Number(argv[++i]);
    else if (arg === "--remove" || arg === "--delete") opts.remove = true;
    else if (arg === "--find") opts.find = argv[++i] || "";
    else throw new Error(`Unknown argument: ${arg}`);
  }
  return opts;
}

function normalizeText(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function parseYouTubeTimeParam(raw) {
  if (!raw) return undefined;
  const trimmed = String(raw).trim().toLowerCase();
  if (!trimmed) return undefined;
  if (/^\d+$/.test(trimmed)) {
    const secs = Number(trimmed);
    return Number.isFinite(secs) && secs > 0 ? Math.floor(secs) : undefined;
  }
  const match = trimmed.match(/^(?:(\d+)h)?(?:(\d+)m)?(?:(\d+)s?)?$/);
  if (!match) return undefined;
  const total =
    (match[1] ? Number(match[1]) * 3600 : 0) +
    (match[2] ? Number(match[2]) * 60 : 0) +
    (match[3] ? Number(match[3]) : 0);
  return total > 0 ? total : undefined;
}

export function parseYouTubeInput(input) {
  const trimmed = String(input || "").trim();
  if (!trimmed) return null;
  if (YOUTUBE_ID_REGEX.test(trimmed)) {
    return { videoId: trimmed };
  }

  let parsed;
  try {
    parsed = new URL(/^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`);
  } catch {
    return null;
  }

  const host = parsed.hostname.toLowerCase();
  const parts = parsed.pathname.split("/").filter(Boolean);
  let videoId = null;

  if (host === "youtu.be") {
    videoId = parts[0] || null;
  } else if (YOUTUBE_HOSTS.has(host)) {
    if (parsed.pathname === "/watch" || parsed.pathname === "/watch/") {
      videoId = parsed.searchParams.get("v");
    } else if (
      parts.length >= 2 &&
      ["embed", "shorts", "live", "v"].includes(parts[0])
    ) {
      videoId = parts[1];
    }
  }

  if (!videoId || !YOUTUBE_ID_REGEX.test(videoId)) return null;

  const startSeconds =
    parseYouTubeTimeParam(parsed.searchParams.get("t")) ??
    parseYouTubeTimeParam(parsed.searchParams.get("start"));

  return startSeconds ? { videoId, startSeconds } : { videoId };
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

function listAllSongs(rootDir) {
  const artistsDir = path.join(rootDir, "app", "artists");
  if (!fs.existsSync(artistsDir)) return [];
  const songs = [];
  for (const artistEntry of fs.readdirSync(artistsDir, { withFileTypes: true })) {
    if (!artistEntry.isDirectory()) continue;
    const artistSlug = artistEntry.name;
    const artistPath = path.join(artistsDir, artistSlug);
    for (const songEntry of fs.readdirSync(artistPath, { withFileTypes: true })) {
      if (!songEntry.isDirectory()) continue;
      const songSlug = songEntry.name;
      const pagePath = path.join(artistPath, songSlug, "page.tsx");
      if (fs.existsSync(pagePath)) {
        songs.push({
          artistSlug,
          songSlug,
          key: `${artistSlug}/${songSlug}`,
          route: `/artists/${artistSlug}/${songSlug}`,
          pagePath: `app/artists/${artistSlug}/${songSlug}/page.tsx`,
        });
      }
    }
  }
  return songs;
}

function resolveArtistAndSong(opts) {
  let artist = opts.artist.trim().toLowerCase();
  let song = opts.song.trim().toLowerCase();

  if (opts.route) {
    const cleaned = opts.route
      .trim()
      .replace(/^https?:\/\/[^/]+/i, "")
      .replace(/^\/+|\/+$/g, "");
    const parts = cleaned.split("/").filter(Boolean);
    if (parts[0] === "artists" && parts.length >= 3) {
      artist = artist || parts[1].toLowerCase();
      song = song || parts[2].toLowerCase();
    } else if (parts.length === 2) {
      artist = artist || parts[0].toLowerCase();
      song = song || parts[1].toLowerCase();
    }
  }

  return { artist, song };
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  const rootDir = process.cwd();
  const configPath = path.join(rootDir, "config", "song-videos.json");

  if (opts.find) {
    const tokens = normalizeText(opts.find).split(" ").filter(Boolean);
    const allSongs = listAllSongs(rootDir);
    const currentConfig = fs.existsSync(configPath)
      ? JSON.parse(fs.readFileSync(configPath, "utf8"))
      : {};

    const matches = allSongs
      .filter((item) => {
        const haystack = normalizeText(`${item.artistSlug} ${item.songSlug}`);
        return tokens.every((token) => haystack.includes(token));
      })
      .slice(0, 20)
      .map((item) => ({
        ...item,
        currentVideo: currentConfig[item.key] || null,
      }));

    console.log(JSON.stringify({ query: opts.find, matches }, null, 2));
    return;
  }

  const { artist, song } = resolveArtistAndSong(opts);
  if (!artist || !song) {
    throw new Error(
      "Specify the target song via --artist <slug> --song <slug> or --route /artists/<artist>/<song> (or use --find <query> to search).",
    );
  }

  const songPagePath = path.join(rootDir, "app", "artists", artist, song, "page.tsx");
  if (!fs.existsSync(songPagePath)) {
    throw new Error(
      `Song page not found: app/artists/${artist}/${song}/page.tsx`,
    );
  }

  const key = `${artist}/${song}`;
  const currentConfig = fs.existsSync(configPath)
    ? JSON.parse(fs.readFileSync(configPath, "utf8"))
    : {};
  const previousVideo = currentConfig[key] || null;

  if (opts.remove) {
    delete currentConfig[key];
    const sorted = Object.fromEntries(
      Object.entries(currentConfig).sort(([a], [b]) => a.localeCompare(b)),
    );
    atomicWrite(configPath, `${JSON.stringify(sorted, null, 2)}\n`);
    console.log(
      JSON.stringify(
        {
          status: "removed",
          key,
          route: `/artists/${artist}/${song}`,
          previousVideo,
          video: null,
        },
        null,
        2,
      ),
    );
    return;
  }

  if (!opts.youtube) {
    throw new Error("Provide --youtube <url-or-id> (or --remove to unlink).");
  }

  const parsed = parseYouTubeInput(opts.youtube);
  if (!parsed) {
    throw new Error(`Invalid YouTube URL or video ID: "${opts.youtube}"`);
  }

  if (opts.start !== undefined) {
    if (!Number.isFinite(opts.start) || opts.start < 0) {
      throw new Error(`Invalid --start seconds: ${opts.start}`);
    }
    if (opts.start > 0) {
      parsed.startSeconds = Math.floor(opts.start);
    } else {
      delete parsed.startSeconds;
    }
  }

  currentConfig[key] = parsed;
  const sorted = Object.fromEntries(
    Object.entries(currentConfig).sort(([a], [b]) => a.localeCompare(b)),
  );
  atomicWrite(configPath, `${JSON.stringify(sorted, null, 2)}\n`);

  console.log(
    JSON.stringify(
      {
        status: previousVideo ? "replaced" : "added",
        key,
        route: `/artists/${artist}/${song}`,
        songPagePath: `app/artists/${artist}/${song}/page.tsx`,
        previousVideo,
        video: parsed,
        watchUrl: `https://www.youtube.com/watch?v=${parsed.videoId}${parsed.startSeconds ? `&t=${parsed.startSeconds}s` : ""}`,
      },
      null,
      2,
    ),
  );
}

main();
