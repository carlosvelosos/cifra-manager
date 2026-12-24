#!/usr/bin/env node

/**
 * Adds a song page (and artist page if new) from a Cifra Club URL,
 * optionally classifies the artist in config/genres.json,
 * and regenerates lib/artists-data.ts.
 *
 * Mirrors the exact templates, slug rules, alias resolution, and escaping
 * in lib/create-from-urls/.
 *
 * Usage:
 *   node .agents/skills/add-song/scripts/add-song.mjs --url "<cifraclub-url>" [options]
 *
 * Options:
 *   --url <url>               Cifra Club song URL (required)
 *   --artist-slug <slug>      Override target artist folder slug
 *   --artist-name <name>      Override display name for the artist
 *   --song-name <name>        Override display name for the song
 *   --genre <id[,id...]>      Genre ID(s) to assign in config/genres.json
 *   --overwrite               Overwrite existing song page if present
 *   --dry-run                 Inspect resolution & existence without writing files
 */

import * as fs from "node:fs";
import * as path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

const CIFRA_CLUB_HOSTS = new Set([
  "cifraclub.com.br",
  "www.cifraclub.com.br",
  "m.cifraclub.com.br",
]);
const TIMEOUT_MS = 15_000;
const MAX_BODY_BYTES = 2_000_000;

const songPageTemplate = `import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";

// URL: URL_PLACEHOLDER

const cifra = \`CIFRA_CONTENT\`;

const [title, ...restOfCifra] = cifra.split("\\n\\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\\n\\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\\n\\n");

export default function COMPONENT_NAME() {
  const cifraStructure = convertToStructure(mainCifra || "", title || "", "URL_PLACEHOLDER");
  return (
    <>
      <SongPageDisplay title={title || ""} cifraData={cifraStructure} artistSlug="ARTIST_SLUG" songSlug="SONG_SLUG" />
      <FloatingMenu />
    </>
  );
}
`;

const artistPageTemplate = `"use client";

import ArtistPage from "@/components/artist-page";

export default function ARTIST_COMPONENT_NAME() {
  return (
    <ArtistPage
      artistSlug="ARTIST_SLUG"
      artistDisplayName="ARTIST_DISPLAY_NAME"
      description="ARTIST_DESCRIPTION"
    />
  );
}
`;

function parseArgs(argv) {
  const opts = {
    url: "",
    artistSlug: "",
    artistName: "",
    songName: "",
    genres: [],
    overwrite: false,
    dryRun: false,
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--url") opts.url = argv[++i] || "";
    else if (arg === "--artist-slug") opts.artistSlug = argv[++i] || "";
    else if (arg === "--artist-name") opts.artistName = argv[++i] || "";
    else if (arg === "--song-name") opts.songName = argv[++i] || "";
    else if (arg === "--genre" || arg === "--genres") {
      const raw = argv[++i] || "";
      opts.genres.push(
        ...raw
          .split(",")
          .map((g) => g.trim())
          .filter(Boolean),
      );
    } else if (arg === "--overwrite") opts.overwrite = true;
    else if (arg === "--dry-run") opts.dryRun = true;
    else if (!arg.startsWith("--") && !opts.url) opts.url = arg;
    else throw new Error(`Unknown argument: ${arg}`);
  }
  return opts;
}

function normalizePathSlug(slug) {
  return slug.replace(/^-+|-+$/g, "").toLowerCase();
}

function normalizeCifraClubUrl(rawUrl) {
  const parsed = new URL(rawUrl.trim());
  const host = parsed.hostname.toLowerCase();
  if (!CIFRA_CLUB_HOSTS.has(host)) {
    throw new Error(`URL host must be cifraclub.com.br (got ${parsed.hostname})`);
  }
  const parts = parsed.pathname.split("/").filter(Boolean);
  if (parts.length < 2) {
    throw new Error(`Invalid Cifra Club song URL path: ${parsed.pathname}`);
  }
  const artist = normalizePathSlug(parts[0]);
  const song = normalizePathSlug(parts[1]);
  if (!artist || !song || song === "letra") {
    throw new Error(`Could not extract valid artist/song slugs from URL: ${rawUrl}`);
  }
  const canonicalUrl = `https://www.cifraclub.com.br/${artist}/${song}/`;
  return { artist, song, canonicalUrl };
}

function assertSlug(slug, field) {
  if (!/^[a-zA-Z0-9]+(?:-[a-zA-Z0-9]+)*$/.test(slug)) {
    throw new Error(`Invalid ${field}: "${slug}"`);
  }
}

function slugToDisplayName(slug) {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

function escapeForTemplateLiteral(input) {
  let output = "";
  for (let i = 0; i < input.length; i += 1) {
    const ch = input[i];
    const next = input[i + 1];
    if (ch === "\\") {
      output += "\\\\";
      if (next === "\\") i += 1;
    } else if (ch === "`") {
      output += "\\`";
    } else if (ch === "$" && next === "{") {
      output += "\\${";
      i += 1;
    } else {
      output += ch;
    }
  }
  return output;
}

function createComponentName(songName) {
  const baseName = songName
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]/g, " ")
    .split(" ")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join("");
  const safeName = /^\d/.test(baseName) ? `Song${baseName}` : baseName;
  return `${safeName}Page`;
}

function createArtistComponentName(artistSlug) {
  const baseName = artistSlug
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join("");
  const safeName = /^\d/.test(baseName) ? `Artist${baseName}` : baseName;
  return `${safeName}Page`;
}

function createArtistDescription(artistDisplayName) {
  return `Discover the amazing songs of ${artistDisplayName}. Enjoy their most beloved tracks with complete chords and lyrics for guitar and other instruments.`;
}

function loadArtistAliases(rootDir) {
  const aliasFile = path.join(rootDir, "lib", "artist-aliases.ts");
  if (!fs.existsSync(aliasFile)) return {};
  const src = fs.readFileSync(aliasFile, "utf8");
  const aliases = {};
  const blockMatch = src.match(/ARTIST_ALIASES[^=]*=\s*\{([\s\S]*?)\};/);
  if (!blockMatch) return aliases;
  const entryRegex = /(?:"([^"]+)"|'([^']+)'|([a-zA-Z0-9_-]+))\s*:\s*(?:"([^"]+)"|'([^']+)')/g;
  let m;
  while ((m = entryRegex.exec(blockMatch[1])) !== null) {
    const key = m[1] || m[2] || m[3];
    const value = m[4] || m[5];
    if (key && value) aliases[key] = value;
  }
  return aliases;
}

function extractPreContents(html) {
  const contents = [];
  const preRegex = /<pre\b[^>]*>([\s\S]*?)<\/pre>/gi;
  let match;
  while ((match = preRegex.exec(html)) !== null) {
    contents.push(
      match[1]
        .replace(/&amp;/g, "&")
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&nbsp;/g, " "),
    );
  }
  return contents;
}

async function fetchCifraHtml(url) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; CifraManager/1.0)",
        Accept: "text/html,application/xhtml+xml",
        "Accept-Language": "pt-BR,pt;q=0.9,en;q=0.8",
      },
    });
    if (!response.ok) {
      throw new Error(`Failed to fetch URL (${response.status}): ${url}`);
    }
    const body = await response.text();
    if (Buffer.byteLength(body, "utf8") > MAX_BODY_BYTES) {
      throw new Error(`Response exceeds ${MAX_BODY_BYTES} bytes`);
    }
    return body;
  } finally {
    clearTimeout(timeout);
  }
}

function atomicWrite(filePath, content) {
  const tmp = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  try {
    fs.writeFileSync(tmp, content, "utf8");
    fs.renameSync(tmp, filePath);
  } finally {
    if (fs.existsSync(tmp)) fs.rmSync(tmp, { force: true });
  }
}

function updateGenresConfig(rootDir, artistSlug, requestedGenres) {
  const configPath = path.join(rootDir, "config", "genres.json");
  const config = JSON.parse(fs.readFileSync(configPath, "utf8"));
  const validIds = new Set(config.genres.map((g) => g.id));

  for (const g of requestedGenres) {
    if (!validIds.has(g)) {
      throw new Error(
        `Invalid genre ID "${g}". Valid genres: ${[...validIds].join(", ")}`,
      );
    }
  }

  const existing = config.artistGenres[artistSlug];
  if (requestedGenres.length === 0) {
    return {
      updated: false,
      needsGenre: !Array.isArray(existing) || existing.length === 0,
      validGenres: [...validIds],
      currentGenres: existing || [],
    };
  }

  const deduped = [...new Set(requestedGenres)];
  const entries = Object.entries({ ...config.artistGenres, [artistSlug]: deduped }).sort(
    ([a], [b]) => a.localeCompare(b),
  );
  config.artistGenres = Object.fromEntries(entries);
  atomicWrite(configPath, `${JSON.stringify(config, null, 2)}\n`);
  return {
    updated: true,
    needsGenre: false,
    validGenres: [...validIds],
    currentGenres: deduped,
  };
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (!opts.url) {
    console.error("Usage: node add-song.mjs --url <cifraclub-url> [--artist-slug <slug>] [--artist-name <name>] [--song-name <name>] [--genre <id,...>] [--overwrite] [--dry-run]");
    process.exit(1);
  }

  const rootDir = process.cwd();
  const artistsDir = path.join(rootDir, "app", "artists");
  const aliases = loadArtistAliases(rootDir);
  const { artist: urlArtistSlug, song: songSlug, canonicalUrl } = normalizeCifraClubUrl(opts.url);

  const existingArtists = fs.existsSync(artistsDir)
    ? fs
        .readdirSync(artistsDir, { withFileTypes: true })
        .filter((d) => d.isDirectory())
        .map((d) => d.name)
    : [];

  const aliasTarget = aliases[urlArtistSlug];
  const resolvedArtistSlug = opts.artistSlug
    ? normalizePathSlug(opts.artistSlug)
    : aliasTarget || urlArtistSlug;

  assertSlug(resolvedArtistSlug, "artist slug");
  assertSlug(songSlug, "song slug");

  const artistExists = existingArtists.includes(resolvedArtistSlug);
  const songPagePath = path.join(artistsDir, resolvedArtistSlug, songSlug, "page.tsx");
  const songExists = artistExists && fs.existsSync(songPagePath);

  const suggestions =
    !artistExists && !aliasTarget && !opts.artistSlug
      ? existingArtists.filter((folder) => {
          const folderTokens = folder.split("-");
          const urlTokens = urlArtistSlug.split("-");
          return (
            folderTokens.includes(urlArtistSlug) ||
            urlTokens.some((t) => t.length >= 4 && folderTokens.includes(t))
          );
        })
      : [];

  const artistDisplayName = opts.artistName || slugToDisplayName(resolvedArtistSlug);
  const songDisplayName = opts.songName || slugToDisplayName(songSlug);

  const genresConfig = JSON.parse(
    fs.readFileSync(path.join(rootDir, "config", "genres.json"), "utf8"),
  );
  const currentArtistGenres = genresConfig.artistGenres?.[resolvedArtistSlug] || [];
  const validGenreIds = genresConfig.genres.map((g) => g.id);

  if (opts.dryRun) {
    console.log(
      JSON.stringify(
        {
          dryRun: true,
          canonicalUrl,
          urlArtistSlug,
          resolvedArtistSlug,
          aliasResolved: Boolean(aliasTarget),
          songSlug,
          artistDisplayName,
          songDisplayName,
          artistExists,
          songExists,
          suggestions,
          route: `/artists/${resolvedArtistSlug}/${songSlug}`,
          needsGenreClassification: currentArtistGenres.length === 0,
          currentArtistGenres,
          validGenreIds,
        },
        null,
        2,
      ),
    );
    return;
  }

  if (songExists && !opts.overwrite) {
    throw new Error(
      `Song already exists at app/artists/${resolvedArtistSlug}/${songSlug}/page.tsx (pass --overwrite to replace it)`,
    );
  }

  const html = await fetchCifraHtml(canonicalUrl);
  const preContents = extractPreContents(html);
  if (!preContents.length || !preContents[0].trim()) {
    throw new Error(`No chord <pre> block found on ${canonicalUrl}`);
  }

  const artistPath = path.join(artistsDir, resolvedArtistSlug);
  const artistPagePath = path.join(artistPath, "page.tsx");
  const songDirPath = path.join(artistPath, songSlug);

  let artistPageCreated = false;
  if (!fs.existsSync(artistPath)) {
    fs.mkdirSync(artistPath, { recursive: true });
  }
  if (!fs.existsSync(artistPagePath)) {
    const artistPage = artistPageTemplate
      .replace("ARTIST_COMPONENT_NAME", createArtistComponentName(resolvedArtistSlug))
      .replace("ARTIST_SLUG", resolvedArtistSlug)
      .replace("ARTIST_DISPLAY_NAME", artistDisplayName)
      .replace("ARTIST_DESCRIPTION", createArtistDescription(artistDisplayName));
    atomicWrite(artistPagePath, artistPage);
    artistPageCreated = true;
  }

  if (!fs.existsSync(songDirPath)) {
    fs.mkdirSync(songDirPath, { recursive: true });
  }

  const rawPre = preContents[0];
  const firstLine = rawPre.split("\n")[0]?.trim() || "";
  const cifraContent =
    firstLine.includes(" - ") && !firstLine.startsWith("<")
      ? rawPre
      : `${artistDisplayName} - ${songDisplayName}\n\n${rawPre}`;

  const pageContent = songPageTemplate
    .replace(/URL_PLACEHOLDER/g, canonicalUrl)
    .replace("CIFRA_CONTENT", escapeForTemplateLiteral(cifraContent))
    .replace("COMPONENT_NAME", createComponentName(songDisplayName))
    .replace(/ARTIST_SLUG/g, resolvedArtistSlug)
    .replace(/SONG_SLUG/g, songSlug);

  const songStatus = fs.existsSync(songPagePath) ? "updated" : "created";
  atomicWrite(songPagePath, pageContent);

  const genreResult = updateGenresConfig(rootDir, resolvedArtistSlug, opts.genres);

  const { generateArtistsData } = require(path.join(rootDir, "scripts", "generate-artists-data.js"));
  const regenResult = await generateArtistsData();

  console.log(
    JSON.stringify(
      {
        status: songStatus,
        artistPageCreated,
        canonicalUrl,
        route: `/artists/${resolvedArtistSlug}/${songSlug}`,
        songPagePath: `app/artists/${resolvedArtistSlug}/${songSlug}/page.tsx`,
        artistPagePath: artistPageCreated ? `app/artists/${resolvedArtistSlug}/page.tsx` : undefined,
        genres: genreResult,
        navigationDataStatus: regenResult?.status || "unknown",
        suggestions,
      },
      null,
      2,
    ),
  );

  if (genreResult.needsGenre) {
    console.warn(
      `\nWARNING: Artist "${resolvedArtistSlug}" is not classified in config/genres.json. Add it (or re-run with --genre <id>) before running test:genres-integrity. Valid genres: ${genreResult.validGenres.join(", ")}`,
    );
  }
}

main().catch((err) => {
  console.error(`Error: ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
});
