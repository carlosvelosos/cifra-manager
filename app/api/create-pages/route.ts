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
    log?.("Artist page created");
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
): { success: boolean; error?: string } {
  try {
    const artistSlug = path.basename(artistPath);
    const songPath = path.join(artistPath, songSlug);
    const pagePath = path.join(songPath, "page.tsx");
    log?.(`Prepare song path ${songPath}`);

    // Check if song directory already exists
    if (fs.existsSync(songPath) && !overwrite) {
      log?.("Song directory exists and overwrite is false");
      return { success: false, error: "Song directory already exists" };
    }

    // Create song directory if it doesn't exist
    if (!fs.existsSync(songPath)) {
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

    // Write page.tsx file (overwrite if exists and overwrite=true)
    fs.writeFileSync(pagePath, pageContent, "utf8");
    log?.("Song page file written successfully");

    return { success: true };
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

    log(`Executing script: ${generateScriptPath}`);
    execSync(`node "${generateScriptPath}"`, { stdio: "inherit" });

    const dataPath = path.join(process.cwd(), "lib", "artists-data.ts");
    const stats = fs.statSync(dataPath);
    log(`Regeneration completed at ${stats.mtime.toISOString()}`);

    return { success: true };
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
  try {
    const body = await request.json();
    const { pages } = body as { pages: CreatePageRequest[] };

    console.log("\n🎨 CREATE PAGES API called");
    console.log("📦 Number of pages to create:", pages?.length);

    if (!pages || !Array.isArray(pages) || pages.length === 0) {
      return NextResponse.json(
        { error: "Please provide an array of pages to create" },
        { status: 400 },
      );
    }

    return createLogStream(async (send) => {
      const artistsDir = path.join(process.cwd(), "app", "artists");
      const results: Array<{
        artist: string;
        song: string;
        success: boolean;
        error?: string;
      }> = [];

      send({
        type: "log",
        message: `CREATE START: ${pages.length} page(s) queued`,
      });

      pages.forEach((page, index) => {
        send({
          type: "log",
          message: `QUEUE ${index + 1}/${pages.length}: ${page.artist} - ${page.song} overwrite=${page.overwrite ? "yes" : "no"}`,
        });
      });

      for (let index = 0; index < pages.length; index++) {
        const page = pages[index];
        const { artist, artistSlug, song, songSlug, content, url, overwrite } =
          page;

        send({
          type: "log",
          message: `CREATE ${index + 1}/${pages.length}: ${artist} - ${song}`,
        });
        send({
          type: "log",
          message: `STEP ${index + 1}/${pages.length}: artistSlug=${artistSlug} songSlug=${songSlug} overwrite=${overwrite ? "yes" : "no"}`,
        });

        try {
          const artistPath = path.join(artistsDir, artistSlug);

          if (!fs.existsSync(artistPath)) {
            send({
              type: "log",
              message: `STEP ${index + 1}/${pages.length}: create artist directory ${artistPath}`,
            });
            fs.mkdirSync(artistPath, { recursive: true });
          } else {
            send({
              type: "log",
              message: `STEP ${index + 1}/${pages.length}: artist directory already exists ${artistPath}`,
            });
          }

          createArtistPageIfNotExists(
            artistPath,
            artistSlug,
            artist,
            (message) => {
              send({
                type: "log",
                message: `STEP ${index + 1}/${pages.length}: ${message}`,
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
                message: `STEP ${index + 1}/${pages.length}: ${message}`,
              });
            },
          );

          send({
            type: "log",
            message: `RESULT ${index + 1}/${pages.length}: success=${songResult.success}${songResult.error ? ` error=${songResult.error}` : ""}`,
          });

          results.push({
            artist,
            song,
            success: songResult.success,
            error: songResult.error,
          });
        } catch (error) {
          const message =
            error instanceof Error ? error.message : "Unknown error";
          send({
            type: "log",
            message: `RESULT ${index + 1}/${pages.length}: success=false error=${message}`,
          });
          results.push({
            artist,
            song,
            success: false,
            error: message,
          });
        }
      }

      send({ type: "log", message: "REGEN: Start artists data regeneration" });
      const regenResult = regenerateArtistsDataWithLogs((message) => {
        send({ type: "log", message: `REGEN: ${message}` });
      });
      send({
        type: "log",
        message: `REGEN: done success=${regenResult.success}${regenResult.error ? ` error=${regenResult.error}` : ""}`,
      });

      send({
        type: "done",
        data: {
          results,
          dataRegenerated: regenResult.success,
          dataRegenError: regenResult.error,
        },
      });
    });
  } catch (error) {
    console.error("❌ Error creating pages:", error);
    return NextResponse.json(
      { error: "Failed to create pages" },
      { status: 500 },
    );
  }
}
