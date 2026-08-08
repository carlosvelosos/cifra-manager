import { NextRequest, NextResponse } from "next/server";
import * as fs from "fs";
import * as path from "path";
import { ARTIST_ALIASES } from "@/lib/artist-aliases";

interface LogEvent {
  type: "log" | "done" | "error";
  message?: string;
  data?: unknown;
}

/**
 * API Route: Process URLs
 *
 * Takes a list of Cifra Club URLs, fetches content, extracts artist/song info,
 * checks if pages already exist, and returns preview data for user approval.
 */

interface ProcessedUrl {
  url: string;
  status: "success" | "error" | "exists";
  artist?: string;
  artistSlug?: string;
  song?: string;
  songSlug?: string;
  content?: string;
  error?: string;
  artistExists?: boolean;
  songExists?: boolean;
  artistPath?: string;
  songPath?: string;
  aliasResolved?: boolean;
  originalSlug?: string;
  suggestions?: string[];
}

function createOperationId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function getOperationId(request: NextRequest, prefix: string): string {
  const headerValue = request.headers
    .get("x-create-from-urls-operation-id")
    ?.trim();

  return headerValue || createOperationId(prefix);
}

function createServerLogger(scope: string, operationId: string) {
  return (message: string, details?: unknown) => {
    const prefix = `[create-from-urls][server][${scope}][${operationId}]`;
    if (details !== undefined) {
      console.log(prefix, message, details);
      return;
    }

    console.log(prefix, message);
  };
}

/**
 * Fetch HTML content from a URL using undici-based fetch (HTTP/2, better TLS fingerprint)
 */
async function fetchURL(url: string): Promise<string> {
  const res = await fetch(url, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36",
      Accept:
        "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
      "Accept-Language": "pt-BR,pt;q=0.9,en-US;q=0.8,en;q=0.7",
    },
  });
  if (!res.ok) {
    throw new Error(`Failed to fetch URL. Status code: ${res.status}`);
  }
  return res.text();
}

function createLogStream(
  handler: (send: (event: LogEvent) => void) => Promise<void>,
): NextResponse {
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      const send = (event: LogEvent) => {
        controller.enqueue(encoder.encode(`${JSON.stringify(event)}\n`));
      };

      try {
        await handler(send);
      } catch (error) {
        send({
          type: "error",
          message:
            error instanceof Error ? error.message : "Unexpected stream error",
        });
      } finally {
        controller.close();
      }
    },
  });

  return new NextResponse(stream, {
    headers: {
      "Content-Type": "application/x-ndjson; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
      Connection: "keep-alive",
    },
  });
}

/**
 * Extract content from <pre> tags
 * Preserves HTML tags like <b>, <span>, etc. while decoding escaped entities
 */
function extractPreContent(html: string): string[] {
  const preContents: string[] = [];
  const preRegex = /<pre[^>]*>([\s\S]*?)<\/pre>/gi;
  let match;

  while ((match = preRegex.exec(html)) !== null) {
    // Get the content - HTML tags are already in proper format in Cifra Club
    // We only need to decode specific HTML entities that should be characters
    const content = match[1]
      .replace(/&amp;/g, "&") // & character
      .replace(/&quot;/g, '"') // " character
      .replace(/&#39;/g, "'") // ' character
      .replace(/&nbsp;/g, " "); // non-breaking space

    // DO NOT decode &lt; and &gt; - these would break HTML tags like <b>, <span>
    // The content from Cifra Club already has proper HTML tags, not escaped ones

    preContents.push(content);
  }

  return preContents;
}

/**
 * Extract artist and song from Cifra Club URL
 * Format: https://www.cifraclub.com.br/{artist}/{song}/
 */
function extractInfoFromUrl(
  url: string,
): { artist: string; song: string } | null {
  try {
    const urlObj = new URL(url);
    const pathParts = urlObj.pathname.split("/").filter((p) => p);

    if (pathParts.length >= 2) {
      return {
        artist: pathParts[0],
        song: pathParts[1],
      };
    }
  } catch {
    // Invalid URL
  }
  return null;
}

/**
 * Convert slug to display name
 */
function slugToDisplayName(slug: string): string {
  return slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

/**
 * Find fuzzy artist slug matches in the app/artists directory.
 * Checks if any word segment of an existing folder name matches the incoming slug.
 * E.g. "pixote" matches "grupo-pixote" because "pixote" is a segment.
 */
function findFuzzySuggestions(artistSlug: string): string[] {
  const artistsDir = path.join(process.cwd(), "app", "artists");
  try {
    const folders = fs
      .readdirSync(artistsDir, { withFileTypes: true })
      .filter((d) => d.isDirectory())
      .map((d) => d.name);

    return folders.filter((folder) => {
      const segments = folder.split("-");
      return segments.includes(artistSlug);
    });
  } catch {
    return [];
  }
}

/**
 * Check if artist and song pages exist.
 * Resolves alias map first; falls back to fuzzy suggestions if no match.
 */
function checkExistence(artistSlug: string, songSlug: string) {
  const artistsDir = path.join(process.cwd(), "app", "artists");

  // 1. Check alias map
  const aliasSlug = ARTIST_ALIASES[artistSlug];
  const aliasResolved = !!aliasSlug;
  const resolvedSlug = aliasSlug ?? artistSlug;

  const artistPath = path.join(artistsDir, resolvedSlug);
  const songPath = path.join(artistPath, songSlug);

  const artistExists = fs.existsSync(artistPath);
  const songExists =
    fs.existsSync(songPath) && fs.existsSync(path.join(songPath, "page.tsx"));

  // 2. Fuzzy suggestions — only when artist not found and no alias resolved it
  const suggestions =
    !artistExists && !aliasResolved ? findFuzzySuggestions(artistSlug) : [];

  return {
    resolvedSlug,
    aliasResolved,
    artistExists,
    songExists,
    suggestions,
    artistPath: artistExists ? `/artists/${resolvedSlug}` : undefined,
    songPath: songExists ? `/artists/${resolvedSlug}/${songSlug}` : undefined,
  };
}

/**
 * Process a single URL
 */
async function processUrl(
  url: string,
  log: (message: string) => void,
): Promise<ProcessedUrl> {
  try {
    log("Parse URL and extract artist/song slugs");
    // Extract artist and song from URL
    const info = extractInfoFromUrl(url);
    if (!info) {
      log("Invalid URL format for Cifra Club");
      return {
        url,
        status: "error",
        error: "Invalid Cifra Club URL format",
      };
    }

    const { artist: originalSlug, song: songSlug } = info;
    const song = slugToDisplayName(songSlug);
    log(`Parsed slugs artist=${originalSlug} song=${songSlug}`);

    // Check if pages already exist (resolves alias + fuzzy suggestions)
    log("Check existing artist/song pages and aliases");
    const existence = checkExistence(originalSlug, songSlug);
    const { resolvedSlug, aliasResolved, suggestions } = existence;
    const artistSlug = resolvedSlug;
    const artist = slugToDisplayName(artistSlug);
    log(
      `Existence artistExists=${existence.artistExists} songExists=${existence.songExists} aliasResolved=${aliasResolved}`,
    );
    if (suggestions.length > 0) {
      log(`Fuzzy suggestions: ${suggestions.join(", ")}`);
    }

    // Fetch content from URL (even if song exists, for overwrite option)
    log("Fetch URL content");
    const html = await fetchURL(url);
    log(`Fetched HTML (${html.length} chars)`);
    log("Extract <pre> blocks from HTML");
    const preContents = extractPreContent(html);
    log(`Extracted ${preContents.length} <pre> block(s)`);

    if (preContents.length === 0) {
      log("No chord content found in <pre> blocks");
      return {
        url,
        status: "error",
        artist,
        artistSlug,
        song,
        songSlug,
        error: "No chord content found in page",
        aliasResolved,
        originalSlug: aliasResolved ? originalSlug : undefined,
        suggestions,
        artistExists: existence.artistExists,
        songExists: existence.songExists,
        artistPath: existence.artistPath,
        songPath: existence.songPath,
      };
    }

    // Get the first <pre> content (chord content)
    const content = preContents[0];
    log(`Selected first chord block (${content.length} chars)`);

    // Return status "exists" if song exists, but include content for overwrite option
    log(
      existence.songExists
        ? "Song already exists; mark as exists with overwrite option"
        : "Song does not exist; mark as success",
    );
    return {
      url,
      status: existence.songExists ? "exists" : "success",
      artist,
      artistSlug,
      song,
      songSlug,
      content,
      aliasResolved,
      originalSlug: aliasResolved ? originalSlug : undefined,
      suggestions,
      artistExists: existence.artistExists,
      songExists: existence.songExists,
      artistPath: existence.artistPath,
      songPath: existence.songPath,
    };
  } catch (error) {
    log(
      `Unhandled processing error: ${error instanceof Error ? error.message : "Unknown error"}`,
    );
    return {
      url,
      status: "error",
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

export async function POST(request: NextRequest) {
  const operationId = getOperationId(request, "process");
  const serverLog = createServerLogger("process-urls", operationId);

  try {
    serverLog("Incoming request");
    const body = await request.json();
    const { urls } = body;
    serverLog("Parsed request body", {
      urlCount: Array.isArray(urls) ? urls.length : 0,
    });

    if (!urls || !Array.isArray(urls) || urls.length === 0) {
      return NextResponse.json(
        { error: "Please provide an array of URLs" },
        { status: 400 },
      );
    }

    const normalizedUrls = urls
      .map((u: unknown) => (typeof u === "string" ? u.trim() : ""))
      .filter((u: string) => u.length > 0);

    serverLog("Normalized URLs", {
      normalizedCount: normalizedUrls.length,
      urls: normalizedUrls,
    });

    if (normalizedUrls.length === 0) {
      return NextResponse.json(
        { error: "Please provide at least one valid URL" },
        { status: 400 },
      );
    }

    return createLogStream(async (send) => {
      const emitLog = (message: string, details?: unknown) => {
        serverLog(message, details);
        send({ type: "log", message });
      };

      const results: ProcessedUrl[] = [];

      emitLog(`PROCESS START: ${normalizedUrls.length} URL(s) queued`, {
        normalizedUrls,
      });
      normalizedUrls.forEach((url: string, index: number) => {
        emitLog(`INPUT ${index + 1}/${normalizedUrls.length}: ${url}`);
      });

      for (let index = 0; index < normalizedUrls.length; index++) {
        const url = normalizedUrls[index];
        emitLog(`PROCESS ${index + 1}/${normalizedUrls.length}: ${url}`);

        const result = await processUrl(url, (message) => {
          emitLog(`STEP ${index + 1}/${normalizedUrls.length}: ${message}`);
        });

        results.push(result);
        emitLog(
          `RESULT ${index + 1}/${normalizedUrls.length}: status=${result.status}${result.artist ? ` artist=${result.artist}` : ""}${result.song ? ` song=${result.song}` : ""}${result.error ? ` error=${result.error}` : ""}`,
          result,
        );
      }

      serverLog("Completed request", {
        resultCount: results.length,
        successCount: results.filter((result) => result.status === "success")
          .length,
        existsCount: results.filter((result) => result.status === "exists")
          .length,
        errorCount: results.filter((result) => result.status === "error")
          .length,
      });

      send({
        type: "done",
        data: { results },
      });
    });
  } catch (error) {
    serverLog("Request failed", error);
    return NextResponse.json(
      { error: "Failed to process URLs" },
      { status: 500 },
    );
  }
}
