import { extractPreContents, extractSongInfoFromUrl, slugToDisplayName } from "./domain";
import type { Log, PageRepository, ProcessedUrl } from "./contracts";

export interface ProcessUrlsDependencies {
  fetchHtml: (url: string) => Promise<string>;
  repository: Pick<PageRepository, "inspect">;
}

export function normalizeUrls(input: unknown): string[] | null {
  if (!Array.isArray(input)) return null;
  if (!input.every((value) => typeof value === "string")) return null;
  const urls = input.map((url) => url.trim()).filter(Boolean);
  return urls.length > 0 ? urls : null;
}

export async function processUrls(
  urls: string[],
  dependencies: ProcessUrlsDependencies,
  log: Log = () => undefined,
): Promise<ProcessedUrl[]> {
  const results: ProcessedUrl[] = [];
  for (let index = 0; index < urls.length; index += 1) {
    const url = urls[index];
    const prefix = `STEP ${index + 1}/${urls.length}:`;
    const result = await processOneUrl(url, dependencies, (message, details) => log(`${prefix} ${message}`, details));
    results.push(result);
    log(`RESULT ${index + 1}/${urls.length}: status=${result.status}${result.artist ? ` artist=${result.artist}` : ""}${result.song ? ` song=${result.song}` : ""}${result.error ? ` error=${result.error}` : ""}`, result);
  }
  return results;
}

async function processOneUrl(
  url: string,
  dependencies: ProcessUrlsDependencies,
  log: Log,
): Promise<ProcessedUrl> {
  try {
    log("Parse URL and extract artist/song slugs");
    const info = extractSongInfoFromUrl(url);
    if (!info) return { url, status: "error", error: "Invalid Cifra Club URL format" };

    const { artist: originalSlug, song: songSlug } = info;
    const target = dependencies.repository.inspect(originalSlug, songSlug);
    const artistSlug = target.resolvedSlug;
    const artist = slugToDisplayName(artistSlug);
    const song = slugToDisplayName(songSlug);
    log(`Parsed slugs artist=${originalSlug} song=${songSlug}`);
    log(`Existence artistExists=${target.artistExists} songExists=${target.songExists} aliasResolved=${target.aliasResolved}`);
    if (target.suggestions.length) log(`Fuzzy suggestions: ${target.suggestions.join(", ")}`);

    log("Fetch URL content");
    const html = await dependencies.fetchHtml(url);
    log(`Fetched HTML (${html.length} chars)`);
    const preContents = extractPreContents(html);
    log(`Extracted ${preContents.length} <pre> block(s)`);
    const base = {
      url, artist, artistSlug, song, songSlug,
      aliasResolved: target.aliasResolved,
      originalSlug: target.aliasResolved ? originalSlug : undefined,
      suggestions: target.suggestions,
      artistExists: target.artistExists,
      songExists: target.songExists,
      artistPath: target.artistPath,
      songPath: target.songPath,
    };
    if (!preContents.length) return { ...base, status: "error", error: "No chord content found in page" };
    return { ...base, status: target.songExists ? "exists" : "success", content: preContents[0] };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    log(`Unhandled processing error: ${message}`);
    return { url, status: "error", error: message };
  }
}
