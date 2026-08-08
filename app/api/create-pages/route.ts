import { NextRequest, NextResponse } from "next/server";
import * as fs from "fs";
import * as path from "path";
import { execSync } from "child_process";

interface LogEvent {
  type: "log" | "done" | "error";
  message?: string;
  data?: unknown;
}

/**
 * API Route: Create Pages
 *
 * Creates artist and song page files after user approval.
 * Also regenerates the artists-data.ts navigation file.
 */

interface CreatePageRequest {
  artist: string;
  artistSlug: string;
  song: string;
  songSlug: string;
  content: string;
  url: string;
  overwrite?: boolean;
}

let createPagesInFlight = false;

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

function dedupeCreatePageRequests(pages: CreatePageRequest[]): {
  dedupedPages: CreatePageRequest[];
  duplicatesRemoved: number;
} {
  const pageByKey = new Map<string, CreatePageRequest>();

  for (const page of pages) {
    const key = `${page.artistSlug}/${page.songSlug}`;
    const existing = pageByKey.get(key);

    if (!existing) {
      pageByKey.set(key, page);
      continue;
    }

    // Keep latest payload but preserve overwrite=true if any duplicate requested it.
    pageByKey.set(key, {
      ...page,
      overwrite: Boolean(existing.overwrite || page.overwrite),
    });
  }

  return {
    dedupedPages: [...pageByKey.values()],
    duplicatesRemoved: pages.length - pageByKey.size,
  };
}

// Template for the song page.tsx file (NEW FORMAT with structured data)
const pageTemplate = `import SongPageDisplay from "@/components/song-page-display";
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
  // Convert HTML to structured data
  const cifraStructure = convertToStructure(
    mainCifra || "",
    title || "",
    "URL_PLACEHOLDER"
  );

  return (
    <>
      <SongPageDisplay
        title={title || ""}
        cifraData={cifraStructure}
        artistSlug="ARTIST_SLUG"
        songSlug="SONG_SLUG"
      />
      <FloatingMenu />
    </>
  );
}
`;

// Template for the artist page.tsx file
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
 * Create component name from song name
 */
function createComponentName(songName: string): string {
  return (
    songName
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-zA-Z0-9]/g, " ")
      .split(" ")
      .filter((word) => word.length > 0)
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join("") + "Page"
  );
}

/**
 * Create artist component name from artist slug
 */
function createArtistComponentName(artistSlug: string): string {
  return (
    artistSlug
      .split("-")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join("") + "Page"
  );
}

/**
 * Create artist description
 */
function createArtistDescription(artistDisplayName: string): string {
  return `Discover the amazing songs of ${artistDisplayName}. Enjoy their most beloved tracks with complete chords and lyrics for guitar and other instruments.`;
}

/**
 * Create artist page if it doesn't exist
 */
function createArtistPageIfNotExists(
  artistPath: string,
  artistSlug: string,
  artistDisplayName: string,
  log?: (message: string) => void,
): boolean {
  const artistPagePath = path.join(artistPath, "page.tsx");
  log?.(`Artist page path ${artistPagePath}`);

  // Check if artist page already exists
  if (fs.existsSync(artistPagePath)) {
    log?.("Artist page already exists");
    return false; // Already exists
  }

  try {
    const artistComponentName = createArtistComponentName(artistSlug);
    const artistDescription = createArtistDescription(artistDisplayName);

    const artistPageContent = artistPageTemplate
      .replace("ARTIST_COMPONENT_NAME", artistComponentName)
      .replace("ARTIST_SLUG", artistSlug)
      .replace("ARTIST_DISPLAY_NAME", artistDisplayName)
      .replace("ARTIST_DESCRIPTION", artistDescription);

    fs.writeFileSync(artistPagePath, artistPageContent, "utf8");
    log?.(
      `Artist page created bytes=${Buffer.byteLength(artistPageContent, "utf8")}`,
    );
    return true; // Successfully created
  } catch (error) {
    console.error(`Error creating artist page for ${artistSlug}:`, error);
    log?.(
      `Artist page creation failed: ${error instanceof Error ? error.message : "Unknown error"}`,
    );
    return false;
  }
}

/**
 * Create or overwrite song page
 */
function createSongPage(
  artistPath: string,
  songSlug: string,
  songName: string,
  content: string,
  url: string,
  overwrite: boolean = false,
  artistDisplayName?: string,
  log?: (message: string) => void,
): {
  success: boolean;
  status?: "created" | "updated" | "unchanged";
  error?: string;
} {
  try {
    const artistSlug = path.basename(artistPath);
    const songPath = path.join(artistPath, songSlug);
    const pagePath = path.join(songPath, "page.tsx");
    const songPathExists = fs.existsSync(songPath);
    const pagePathExists = fs.existsSync(pagePath);
    log?.(`Prepare song path ${songPath}`);
    log?.(`Resolved page path ${pagePath}`);

    // Check if song directory already exists
    if (songPathExists && !overwrite) {
      log?.("Song directory exists and overwrite is false");
      return { success: false, error: "Song directory already exists" };
    }

    // Create song directory if it doesn't exist
    if (!songPathExists) {
      log?.("Create song directory");
      fs.mkdirSync(songPath, { recursive: true });
    } else {
      log?.("Song directory exists and overwrite is true");
    }

    // Create title line in format "Artist - Song"
    const titleLine = `${artistDisplayName || songName} - ${songName}`;

    // Add title to the beginning of content if not already present
    let cifraContent = content;
    const firstLine = content.split("\n")[0]?.trim() || "";
    log?.(`Incoming content bytes=${Buffer.byteLength(content, "utf8")}`);

    // Check if content already has a title line (contains " - " and doesn't start with HTML tags)
    const hasTitle = firstLine.includes(" - ") && !firstLine.startsWith("<");

    if (!hasTitle) {
      // Prepend title line to content
      cifraContent = `${titleLine}\n\n${content}`;
      log?.("Title line was added to content");
    } else {
      log?.("Content already includes a title line");
    }

    // Escape content for safe embedding in a template literal.
    const escapedCifraContent = escapeForTemplateLiteral(cifraContent);

    // Create page content
    const componentName = createComponentName(songName);

    const pageContent = pageTemplate
      .replace(/URL_PLACEHOLDER/g, url)
      .replace("CIFRA_CONTENT", escapedCifraContent)
      .replace("COMPONENT_NAME", componentName)
      .replace(/ARTIST_SLUG/g, artistSlug)
      .replace(/SONG_SLUG/g, songSlug);

    log?.(
      `Generated page content bytes=${Buffer.byteLength(pageContent, "utf8")}`,
    );

    if (overwrite && pagePathExists) {
      const existingContent = fs.readFileSync(pagePath, "utf8");
      log?.(
        `Compare existing page bytes=${Buffer.byteLength(existingContent, "utf8")}`,
      );
      if (existingContent === pageContent) {
        log?.("Song page content unchanged; write skipped");
        return { success: true, status: "unchanged" };
      }
    }

    fs.writeFileSync(pagePath, pageContent, "utf8");
    const status = pagePathExists ? "updated" : "created";
    log?.(`Song page file written successfully (${status})`);

    return { success: true, status };
  } catch (error) {
    log?.(
      `Song page creation failed: ${error instanceof Error ? error.message : "Unknown error"}`,
    );
    return {
      success: false,
      error: error instanceof Error ? error.message : "Unknown error",
    };
  }
}

/**
 * Escape text so it is safe inside a JavaScript template literal.
 */
function escapeForTemplateLiteral(input: string): string {
  let out = "";

  for (let i = 0; i < input.length; i++) {
    const ch = input[i];
    const next = input[i + 1];

    if (ch === "\\") {
      // Keep existing escaped backslashes as-is, but escape any single backslash.
      if (next === "\\") {
        out += "\\\\";
        i++;
      } else {
        out += "\\\\";
      }
      continue;
    }

    if (ch === "`") {
      out += "\\`";
      continue;
    }

    if (ch === "$" && next === "{") {
      out += "\\${";
      i++;
      continue;
    }

    out += ch;
  }

  return out;
}

function regenerateArtistsDataWithLogs(log: (message: string) => void): {
  success: boolean;
  status?: "written" | "unchanged";
  error?: string;
} {
  try {
    log("Regeneration start for lib/artists-data.ts");
    const generateScriptPath = path.join(
      process.cwd(),
      "scripts",
      "generate-artists-data.js",
    );

    if (!fs.existsSync(generateScriptPath)) {
      log(`Regeneration failed: script not found at ${generateScriptPath}`);
      return {
        success: false,
        error: "generate-artists-data.js script not found",
      };
    }

    const dataPath = path.join(process.cwd(), "lib", "artists-data.ts");
    const previousMtime = fs.existsSync(dataPath)
      ? fs.statSync(dataPath).mtimeMs
      : null;
    log(`Existing artists-data path ${dataPath}`);
    log(`Existing artists-data mtime=${previousMtime ?? "missing"}`);

    log(`Executing script: ${generateScriptPath}`);
    const commandOutput = execSync(`node "${generateScriptPath}"`, {
      encoding: "utf8",
      stdio: "pipe",
    });

    if (commandOutput?.trim()) {
      commandOutput
        .split(/\r?\n/)
        .filter((line) => line.trim().length > 0)
        .forEach((line) => log(`script> ${line}`));
    }

    const stats = fs.statSync(dataPath);
    const status =
      previousMtime !== null && previousMtime === stats.mtimeMs
        ? "unchanged"
        : "written";
    log(
      `Regeneration completed at ${stats.mtime.toISOString()} (${status}) size=${stats.size}`,
    );

    return { success: true, status };
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Failed to regenerate artists data";
    log(`Regeneration failed: ${message}`);
    return {
      success: false,
      error: message,
    };
  }
}

export async function POST(request: NextRequest) {
  const operationId = getOperationId(request, "create");
  const serverLog = createServerLogger("create-pages", operationId);

  if (createPagesInFlight) {
    serverLog("Rejected request because another create operation is in flight");
    return NextResponse.json(
      {
        error:
          "A create-pages operation is already running. Please wait for it to finish.",
      },
      { status: 429 },
    );
  }

  createPagesInFlight = true;

  try {
    const body = await request.json();
    const { pages } = body as { pages: CreatePageRequest[] };

    serverLog("Incoming request", {
      pageCount: Array.isArray(pages) ? pages.length : 0,
      pages,
    });

    if (!pages || !Array.isArray(pages) || pages.length === 0) {
      return NextResponse.json(
        { error: "Please provide an array of pages to create" },
        { status: 400 },
      );
    }

    return createLogStream(async (send) => {
      const emitLog = (message: string, details?: unknown) => {
        serverLog(message, details);
        send({ type: "log", message });
      };

      const artistsDir = path.join(process.cwd(), "app", "artists");
      const { dedupedPages, duplicatesRemoved } =
        dedupeCreatePageRequests(pages);
      const results: Array<{
        artist: string;
        song: string;
        success: boolean;
        status?: "created" | "updated" | "unchanged";
        artistDirectoryCreated?: boolean;
        artistPageCreated?: boolean;
        error?: string;
      }> = [];
      let successfulMutations = 0;

      emitLog(`CREATE START: ${dedupedPages.length} page(s) queued`, {
        artistsDir,
        dedupedPages,
      });

      if (duplicatesRemoved > 0) {
        emitLog(
          `CREATE DEDUPE: removed ${duplicatesRemoved} duplicate page target(s)`,
        );
      }

      dedupedPages.forEach((page, index) => {
        emitLog(
          `QUEUE ${index + 1}/${dedupedPages.length}: ${page.artist} - ${page.song} overwrite=${page.overwrite ? "yes" : "no"}`,
          page,
        );
      });

      for (let index = 0; index < dedupedPages.length; index++) {
        const page = dedupedPages[index];
        const { artist, artistSlug, song, songSlug, content, url, overwrite } =
          page;

        emitLog(
          `CREATE ${index + 1}/${dedupedPages.length}: ${artist} - ${song}`,
        );
        emitLog(
          `STEP ${index + 1}/${dedupedPages.length}: artistSlug=${artistSlug} songSlug=${songSlug} overwrite=${overwrite ? "yes" : "no"}`,
          page,
        );

        try {
          const artistPath = path.join(artistsDir, artistSlug);
          const artistDirectoryExisted = fs.existsSync(artistPath);
          let artistDirectoryCreated = false;

          if (!artistDirectoryExisted) {
            emitLog(
              `STEP ${index + 1}/${dedupedPages.length}: create artist directory ${artistPath}`,
            );
            fs.mkdirSync(artistPath, { recursive: true });
            artistDirectoryCreated = true;
          } else {
            emitLog(
              `STEP ${index + 1}/${dedupedPages.length}: artist directory already exists ${artistPath}`,
            );
          }

          const artistPageCreated = createArtistPageIfNotExists(
            artistPath,
            artistSlug,
            artist,
            (message) => {
              send({
                type: "log",
                message: `STEP ${index + 1}/${dedupedPages.length}: ${message}`,
              });
            },
          );

          const songResult = createSongPage(
            artistPath,
            songSlug,
            song,
            content,
            url,
            overwrite || false,
            artist,
            (message) => {
              send({
                type: "log",
                message: `STEP ${index + 1}/${dedupedPages.length}: ${message}`,
              });
            },
          );

          emitLog(
            `RESULT ${index + 1}/${dedupedPages.length}: success=${songResult.success}${songResult.status ? ` status=${songResult.status}` : ""}${songResult.error ? ` error=${songResult.error}` : ""}`,
            songResult,
          );

          const songMutated =
            songResult.status === "created" || songResult.status === "updated";
          const requestMutated =
            songResult.success &&
            (artistDirectoryCreated || artistPageCreated || songMutated);

          if (requestMutated) {
            successfulMutations += 1;
          }

          emitLog(
            `MUTATION ${index + 1}/${dedupedPages.length}: artistDirectoryCreated=${artistDirectoryCreated} artistPageCreated=${artistPageCreated} songStatus=${songResult.status || "none"} requestMutated=${requestMutated}`,
          );

          results.push({
            artist,
            song,
            success: songResult.success,
            status: songResult.status,
            artistDirectoryCreated,
            artistPageCreated,
            error: songResult.error,
          });
        } catch (error) {
          const message =
            error instanceof Error ? error.message : "Unknown error";
          emitLog(
            `RESULT ${index + 1}/${dedupedPages.length}: success=false error=${message}`,
            error,
          );
          results.push({
            artist,
            song,
            success: false,
            error: message,
          });
        }
      }

      let navigationDataStatus: "written" | "unchanged" | "skipped" | "failed" =
        "skipped";
      let navigationDataMutated = false;
      let navigationDataError: string | undefined;

      if (successfulMutations > 0) {
        emitLog(
          `REGEN: start artists data regeneration (mutated requests=${successfulMutations})`,
        );
        const regenResult = regenerateArtistsDataWithLogs((message) => {
          emitLog(`REGEN: ${message}`);
        });

        if (regenResult.success && regenResult.status) {
          navigationDataStatus = regenResult.status;
          navigationDataMutated = regenResult.status === "written";
        } else {
          navigationDataStatus = "failed";
          navigationDataError =
            regenResult.error || "Unknown regeneration failure";
        }

        emitLog(
          `REGEN: done status=${navigationDataStatus}${navigationDataError ? ` error=${navigationDataError}` : ""}`,
        );
      } else {
        emitLog(
          "REGEN: skipped because no page mutation succeeded in this request",
        );
      }

      serverLog("Completed request", {
        successfulMutations,
        resultCount: results.length,
        navigationDataStatus,
        navigationDataMutated,
        navigationDataError,
      });

      send({
        type: "done",
        data: {
          results,
          dataRegenerated:
            navigationDataStatus === "written" ||
            navigationDataStatus === "unchanged",
          dataRegenError: navigationDataError,
          navigationDataStatus,
          navigationDataMutated,
        },
      });
    });
  } catch (error) {
    serverLog("Request failed", error);
    return NextResponse.json(
      { error: "Failed to create pages" },
      { status: 500 },
    );
  } finally {
    serverLog("Release in-flight lock");
    createPagesInFlight = false;
  }
}
