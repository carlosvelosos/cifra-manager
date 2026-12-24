import { ARTIST_ALIASES } from "../artist-aliases";
import type { CreatePageRequest, ProcessedTarget } from "./contracts";

export const CIFRA_CLUB_HOSTS = new Set(["cifraclub.com.br", "www.cifraclub.com.br"]);

function normalizePathSlug(slug: string): string {
  return slug.replace(/^-+|-+$/g, "");
}

export function extractSongInfoFromUrl(url: string): { artist: string; song: string } | null {
  try {
    const parsed = new URL(url);
    if (parsed.protocol !== "https:" || !CIFRA_CLUB_HOSTS.has(parsed.hostname.toLowerCase())) return null;
    const parts = parsed.pathname.split("/").filter(Boolean);
    if (parts.length < 2) return null;
    const artist = normalizePathSlug(parts[0]);
    const song = normalizePathSlug(parts[1]);
    if (!artist || !song) return null;
    return { artist, song };
  } catch {
    return null;
  }
}

export function slugToDisplayName(slug: string): string {
  return slug.split("-").map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");
}

export function extractPreContents(html: string): string[] {
  const contents: string[] = [];
  const preRegex = /<pre\b[^>]*>([\s\S]*?)<\/pre>/gi;
  let match: RegExpExecArray | null;
  while ((match = preRegex.exec(html)) !== null) {
    contents.push(match[1]
      .replace(/&amp;/g, "&")
      .replace(/&quot;/g, '"')
      .replace(/&#39;/g, "'")
      .replace(/&nbsp;/g, " "));
  }
  return contents;
}

export function resolveTarget(
  artistSlug: string,
  songSlug: string,
  artistSlugs: string[],
): ProcessedTarget {
  const alias = ARTIST_ALIASES[artistSlug];
  const resolvedSlug = alias ?? artistSlug;
  const artistExists = artistSlugs.includes(resolvedSlug);
  const songExists = false;
  const suggestions = !artistExists && !alias
    ? artistSlugs.filter((folder) => folder.split("-").includes(artistSlug))
    : [];
  return {
    resolvedSlug,
    aliasResolved: Boolean(alias),
    artistExists,
    songExists,
    suggestions,
    artistPath: artistExists ? `/artists/${resolvedSlug}` : undefined,
    songPath: undefined,
  };
}

export function targetKey(page: Pick<CreatePageRequest, "artistSlug" | "songSlug">): string {
  return `${page.artistSlug}/${page.songSlug}`;
}

export function dedupeCreatePageRequests(pages: CreatePageRequest[]): {
  dedupedPages: CreatePageRequest[];
  duplicatesRemoved: number;
} {
  const pageByKey = new Map<string, CreatePageRequest>();
  for (const page of pages) {
    const key = targetKey(page);
    const existing = pageByKey.get(key);
    pageByKey.set(key, existing
      ? { ...page, overwrite: Boolean(existing.overwrite || page.overwrite) }
      : page);
  }
  return { dedupedPages: [...pageByKey.values()], duplicatesRemoved: pages.length - pageByKey.size };
}

export function escapeForTemplateLiteral(input: string): string {
  let output = "";
  for (let index = 0; index < input.length; index += 1) {
    const character = input[index];
    const next = input[index + 1];
    if (character === "\\") {
      output += next === "\\" ? "\\\\" : "\\\\";
      if (next === "\\") index += 1;
    } else if (character === "`") output += "\\`";
    else if (character === "$" && next === "{") { output += "\\${"; index += 1; }
    else output += character;
  }
  return output;
}

export function createComponentName(songName: string): string {
  const baseName = songName.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-zA-Z0-9]/g, " ")
    .split(" ").filter(Boolean).map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase()).join("");
  const safeName = /^\d/.test(baseName) ? `Song${baseName}` : baseName;
  return `${safeName}Page`;
}

export function createArtistComponentName(artistSlug: string): string {
  const baseName = artistSlug.split("-").filter(Boolean).map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join("");
  const safeName = /^\d/.test(baseName) ? `Artist${baseName}` : baseName;
  return `${safeName}Page`;
}

export function createArtistDescription(artistDisplayName: string): string {
  return `Discover the amazing songs of ${artistDisplayName}. Enjoy their most beloved tracks with complete chords and lyrics for guitar and other instruments.`;
}
