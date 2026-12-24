#!/usr/bin/env node

/**
 * Resolves song title and artist metadata from a YouTube or Spotify URL.
 *
 * Usage:
 *   node .agents/skills/add-song/scripts/resolve-metadata.mjs "<url>"
 */

const TIMEOUT_MS = 15_000;

function decodeHtmlEntities(input) {
  return input
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;|&#x27;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&nbsp;/g, " ");
}

function cleanNoise(text) {
  return text
    .replace(/\s*[\(\[](?:official\s*(?:music\s*)?video|clipe\s*oficial|video\s*oficial|vídeo\s*oficial|lyric\s*video|audio\s*oficial|áudio\s*oficial|ao\s*vivo|live|dvd[^\]\)]*|hd|4k|oficial)[\)\]]/gi, "")
    .replace(/\s*\|\s*.*$/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function cleanChannelName(author) {
  return author
    .replace(/\s*-\s*Topic$/i, "")
    .replace(/\s*(?:Oficial|Official|VEVO)$/i, "")
    .trim();
}

function parseArtistAndSong(rawTitle, fallbackAuthor = "") {
  const cleaned = cleanNoise(rawTitle);
  const separators = [" - ", " – ", " — ", " : "];
  for (const sep of separators) {
    const idx = cleaned.indexOf(sep);
    if (idx > 0) {
      const left = cleaned.slice(0, idx).trim();
      const right = cleaned.slice(idx + sep.length).trim();
      if (left && right) {
        return { artist: left, song: right };
      }
    }
  }
  return {
    artist: cleanChannelName(fallbackAuthor),
    song: cleaned,
  };
}

async function fetchWithTimeout(url, headers = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        "User-Agent": "Mozilla/5.0 (compatible; CifraManager/1.0)",
        "Accept-Language": "pt-BR,pt;q=0.9,en;q=0.8",
        ...headers,
      },
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status} fetching ${url}`);
    }
    return res;
  } finally {
    clearTimeout(timer);
  }
}

function normalizeSpotifyUrl(input) {
  const trimmed = input.trim();
  if (trimmed.startsWith("spotify:track:")) {
    const id = trimmed.slice("spotify:track:".length).split(":")[0];
    return `https://open.spotify.com/track/${id}`;
  }
  const parsed = new URL(trimmed);
  const parts = parsed.pathname.split("/").filter(Boolean);
  const trackIndex = parts.indexOf("track");
  if (trackIndex !== -1 && parts[trackIndex + 1]) {
    return `https://open.spotify.com/track/${parts[trackIndex + 1]}`;
  }
  return trimmed;
}

function detectSource(input) {
  const trimmed = input.trim();
  if (trimmed.startsWith("spotify:track:")) return "spotify";
  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch {
    return "unknown";
  }
  const host = parsed.hostname.toLowerCase();
  if (host === "youtu.be" || host.endsWith("youtube.com")) return "youtube";
  if (host === "open.spotify.com" || host === "spotify.com" || host === "spotify.link") return "spotify";
  if (host === "cifraclub.com.br" || host.endsWith(".cifraclub.com.br")) return "cifraclub";
  return "unknown";
}

async function resolveYouTube(url) {
  const oembedUrl = `https://www.youtube.com/oembed?url=${encodeURIComponent(url)}&format=json`;
  const res = await fetchWithTimeout(oembedUrl, { Accept: "application/json" });
  const data = await res.json();
  const rawTitle = data.title || "";
  const rawAuthor = data.author_name || "";
  const { artist, song } = parseArtistAndSong(rawTitle, rawAuthor);
  return {
    source: "youtube",
    url,
    rawTitle,
    rawAuthor,
    artist,
    song,
    searchQuery: `site:cifraclub.com.br "${artist}" "${song}"`.trim(),
  };
}

function extractMeta(html, attrName, attrValue) {
  const regex = new RegExp(
    `<meta[^>]+${attrName}=["']${attrValue}["'][^>]+content=["']([^"']+)["']|<meta[^>]+content=["']([^"']+)["'][^>]+${attrName}=["']${attrValue}["']`,
    "i",
  );
  const match = html.match(regex);
  return match ? decodeHtmlEntities(match[1] || match[2] || "").trim() : "";
}

async function resolveSpotify(inputUrl) {
  const normalizedUrl = normalizeSpotifyUrl(inputUrl);
  let song = "";
  let artist = "";
  let rawTitle = "";

  // Fetch Open Graph tags from the Spotify track page (gives both song and artist)
  try {
    const res = await fetchWithTimeout(normalizedUrl, { Accept: "text/html" });
    const html = await res.text();
    const titleTag = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
    rawTitle = titleTag ? decodeHtmlEntities(titleTag[1]).trim() : "";
    const ogTitle = extractMeta(html, "property", "og:title");
    const ogDesc = extractMeta(html, "property", "og:description");

    if (ogTitle) song = cleanNoise(ogTitle);

    // Common Spotify patterns:
    // title: "Evidências - song and lyrics by Chitãozinho & Xororó | Spotify"
    // og:description: "Chitãozinho & Xororó · Evidências · Song · 1990"
    const byMatch = rawTitle.match(/by\s+(.+?)\s*\|\s*Spotify/i) || rawTitle.match(/de\s+(.+?)\s*\|\s*Spotify/i);
    if (byMatch && byMatch[1]) {
      artist = byMatch[1].trim();
    } else if (ogDesc) {
      const descParts = ogDesc.split("·").map((p) => p.trim()).filter(Boolean);
      if (descParts.length >= 1) {
        artist = descParts[0];
      }
    }
  } catch {
    // Fallback to Spotify oEmbed
  }

  if (!song) {
    const oembedUrl = `https://open.spotify.com/oembed?url=${encodeURIComponent(normalizedUrl)}`;
    const res = await fetchWithTimeout(oembedUrl, { Accept: "application/json" });
    const data = await res.json();
    rawTitle = rawTitle || data.title || "";
    song = cleanNoise(data.title || "");
  }

  return {
    source: "spotify",
    url: normalizedUrl,
    rawTitle,
    artist,
    song,
    searchQuery: artist
      ? `site:cifraclub.com.br "${artist}" "${song}"`
      : `site:cifraclub.com.br "${song}"`,
  };
}

async function main() {
  const inputUrl = process.argv[2];
  if (!inputUrl) {
    console.error("Usage: node resolve-metadata.mjs <youtube-or-spotify-url>");
    process.exit(1);
  }

  const source = detectSource(inputUrl);
  if (source === "youtube") {
    const result = await resolveYouTube(inputUrl);
    console.log(JSON.stringify(result, null, 2));
    return;
  }
  if (source === "spotify") {
    const result = await resolveSpotify(inputUrl);
    console.log(JSON.stringify(result, null, 2));
    return;
  }
  if (source === "cifraclub") {
    console.log(JSON.stringify({ source: "cifraclub", url: inputUrl }, null, 2));
    return;
  }

  console.error(`Unsupported URL source: ${inputUrl}`);
  process.exit(1);
}

main().catch((err) => {
  console.error(`Failed to resolve metadata: ${err instanceof Error ? err.message : String(err)}`);
  process.exit(1);
});
