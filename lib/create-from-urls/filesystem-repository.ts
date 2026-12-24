import * as fs from "node:fs";
import * as path from "node:path";
import { createArtistComponentName, createArtistDescription, createComponentName, resolveTarget } from "./domain";
import type { CreatePageRequest, CreationResult, PageRepository, ProcessedTarget } from "./contracts";

const songPageTemplate = `import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";
import songData from "@/data/songs/ARTIST_SLUG/SONG_SLUG.json";

const [title, ...restOfCifra] = songData.cifra.split("\\n\\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\\n\\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\\n\\n");

export default function COMPONENT_NAME() {
  const cifraStructure = convertToStructure(mainCifra || "", title || "", songData.url || "");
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

function assertSlug(slug: string, field: string): void {
  if (!/^[a-zA-Z0-9]+(?:-[a-zA-Z0-9]+)*$/.test(slug)) throw new Error(`Invalid ${field}`);
}

function atomicWrite(filePath: string, content: string): void {
  const temporaryPath = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  try { fs.writeFileSync(temporaryPath, content, "utf8"); fs.renameSync(temporaryPath, filePath); }
  finally { if (fs.existsSync(temporaryPath)) fs.rmSync(temporaryPath, { force: true }); }
}

export function createFileSystemPageRepository(
  artistsDir = path.join(process.cwd(), "app", "artists"),
  dataSongsDir = path.join(process.cwd(), "data", "songs"),
): PageRepository {
  const inspect = (artistSlug: string, songSlug: string): ProcessedTarget => {
    const folders = fs.existsSync(artistsDir)
      ? fs.readdirSync(artistsDir, { withFileTypes: true }).filter((entry) => entry.isDirectory()).map((entry) => entry.name)
      : [];
    const target = resolveTarget(artistSlug, songSlug, folders);
    const artistPath = path.join(artistsDir, target.resolvedSlug);
    const songPath = path.join(artistPath, songSlug);
    const songExists = target.artistExists && fs.existsSync(path.join(songPath, "page.tsx"));
    return { ...target, songExists, songPath: songExists ? `/artists/${target.resolvedSlug}/${songSlug}` : undefined };
  };

  const createPage = async (request: CreatePageRequest, log: (message: string) => void = () => undefined): Promise<CreationResult> => {
    assertSlug(request.artistSlug, "artist slug"); assertSlug(request.songSlug, "song slug");
    if (!request.content || !request.url) throw new Error("Page content and URL are required");
    const artistPath = path.join(artistsDir, request.artistSlug);
    const songPath = path.join(artistPath, request.songSlug);
    const songPagePath = path.join(songPath, "page.tsx");
    const artistPagePath = path.join(artistPath, "page.tsx");
    const songDataArtistDir = path.join(dataSongsDir, request.artistSlug);
    const songDataPath = path.join(songDataArtistDir, `${request.songSlug}.json`);
    const artistDirectoryCreated = !fs.existsSync(artistPath);
    let artistPageCreated = false;
    try {
      if (artistDirectoryCreated) fs.mkdirSync(artistPath, { recursive: true });
      if (!fs.existsSync(artistPagePath)) {
        const artistPage = artistPageTemplate.replace("ARTIST_COMPONENT_NAME", createArtistComponentName(request.artistSlug))
          .replace("ARTIST_SLUG", request.artistSlug).replace("ARTIST_DISPLAY_NAME", request.artist)
          .replace("ARTIST_DESCRIPTION", createArtistDescription(request.artist));
        atomicWrite(artistPagePath, artistPage); artistPageCreated = true; log("Artist page created");
      }
      if (fs.existsSync(songPath) && !request.overwrite) throw new Error("Song directory already exists");
      if (!fs.existsSync(songPath)) fs.mkdirSync(songPath, { recursive: true });
      if (!fs.existsSync(songDataArtistDir)) fs.mkdirSync(songDataArtistDir, { recursive: true });
      const firstLine = request.content.split("\n")[0]?.trim() || "";
      const cifraContent = (
        firstLine.includes(" - ") && !firstLine.startsWith("<")
          ? request.content
          : `${request.artist} - ${request.song}\n\n${request.content}`
      ).replace(/\r\n/g, "\n");
      const songTitle =
        cifraContent.split("\n\n")[0]?.split("\n")[0]?.trim() ||
        `${request.artist} - ${request.song}`;
      const songDataContent = `${JSON.stringify(
        {
          title: songTitle,
          artistSlug: request.artistSlug,
          songSlug: request.songSlug,
          url: request.url,
          cifra: cifraContent,
        },
        null,
        2,
      )}\n`;
      const pageContent = songPageTemplate
        .replace("COMPONENT_NAME", createComponentName(request.song))
        .replace(/ARTIST_SLUG/g, request.artistSlug).replace(/SONG_SLUG/g, request.songSlug);
      if (
        request.overwrite &&
        fs.existsSync(songPagePath) &&
        fs.existsSync(songDataPath) &&
        fs.readFileSync(songPagePath, "utf8") === pageContent &&
        fs.readFileSync(songDataPath, "utf8") === songDataContent
      )
        return { artist: request.artist, song: request.song, success: true, status: "unchanged", artistDirectoryCreated, artistPageCreated };
      const status = fs.existsSync(songPagePath) ? "updated" : "created";
      atomicWrite(songDataPath, songDataContent);
      atomicWrite(songPagePath, pageContent);
      return { artist: request.artist, song: request.song, success: true, status, artistDirectoryCreated, artistPageCreated };
    } catch (error) {
      if (artistDirectoryCreated && fs.existsSync(artistPath)) fs.rmSync(artistPath, { recursive: true, force: true });
      return { artist: request.artist, song: request.song, success: false, artistDirectoryCreated, artistPageCreated, error: error instanceof Error ? error.message : "Unknown error" };
    }
  };
  return { inspect, createPage };
}
