import { createRequire } from "node:module";
import { NextResponse } from "next/server";
import { isGenreId, type GenreId } from "@/lib/genres";
import {
  readGenresConfig,
  updateArtistGenres,
  updateSongGenreOverride,
  writeGenresConfig,
} from "@/lib/genres-config";

export const dynamic = "force-dynamic";

const require = createRequire(import.meta.url);

function isValidSlug(value: unknown): value is string {
  return typeof value === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
}

function isValidSongHref(value: unknown): value is string {
  return (
    typeof value === "string" &&
    /^\/artists\/[a-z0-9]+(?:-[a-z0-9]+)*\/[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value)
  );
}

function parseGenreArray(value: unknown): GenreId[] | null {
  if (!Array.isArray(value)) return null;
  const result: GenreId[] = [];
  for (const item of value) {
    if (!isGenreId(item)) return null;
    if (!result.includes(item)) {
      result.push(item);
    }
  }
  return result;
}

async function regenerateArtistsData(): Promise<"written" | "unchanged"> {
  const { generateArtistsData } = require("../../../scripts/generate-artists-data");
  const result = (await generateArtistsData()) as { status: "written" | "unchanged" };
  return result.status;
}

export async function GET() {
  try {
    const config = readGenresConfig();
    return NextResponse.json(
      {
        ...config,
        editable: process.env.NODE_ENV === "development",
      },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("Failed to read genres config:", error);
    return NextResponse.json({ error: "Failed to read genres config" }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json({ error: "Genre editing is only available in development" }, { status: 404 });
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const type = body.type;

    if (type === "artist") {
      const artistSlug = body.artistSlug;
      const genres = parseGenreArray(body.genres);
      if (!isValidSlug(artistSlug) || genres === null) {
        return NextResponse.json({ error: "Invalid artist genre update request" }, { status: 400 });
      }

      const config = updateArtistGenres(artistSlug, genres);
      const dataStatus = await regenerateArtistsData();
      return NextResponse.json(
        { ok: true, config, dataStatus },
        { headers: { "Cache-Control": "no-store" } },
      );
    }

    if (type === "song") {
      const songHref = body.songHref;
      const genres = body.genres === null ? null : parseGenreArray(body.genres);
      if (!isValidSongHref(songHref) || (body.genres !== null && genres === null)) {
        return NextResponse.json({ error: "Invalid song genre override request" }, { status: 400 });
      }

      const config = updateSongGenreOverride(songHref, genres);
      const dataStatus = await regenerateArtistsData();
      return NextResponse.json(
        { ok: true, config, dataStatus },
        { headers: { "Cache-Control": "no-store" } },
      );
    }

    if (type === "batch") {
      const config = readGenresConfig();

      if (body.artistGenres && typeof body.artistGenres === "object") {
        for (const [slug, rawGenres] of Object.entries(
          body.artistGenres as Record<string, unknown>,
        )) {
          const parsed = parseGenreArray(rawGenres);
          if (!isValidSlug(slug) || parsed === null) {
            return NextResponse.json(
              { error: `Invalid artistGenres entry for "${slug}"` },
              { status: 400 },
            );
          }
          if (parsed.length === 0) {
            delete config.artistGenres[slug];
          } else {
            config.artistGenres[slug] = parsed;
          }
        }
      }

      if (body.songGenreOverrides && typeof body.songGenreOverrides === "object") {
        for (const [href, rawGenres] of Object.entries(
          body.songGenreOverrides as Record<string, unknown>,
        )) {
          if (!isValidSongHref(href)) {
            return NextResponse.json(
              { error: `Invalid songGenreOverrides href "${href}"` },
              { status: 400 },
            );
          }
          if (rawGenres === null) {
            delete config.songGenreOverrides[href];
          } else {
            const parsed = parseGenreArray(rawGenres);
            if (parsed === null) {
              return NextResponse.json(
                { error: `Invalid songGenreOverrides genres for "${href}"` },
                { status: 400 },
              );
            }
            if (parsed.length === 0) {
              delete config.songGenreOverrides[href];
            } else {
              config.songGenreOverrides[href] = parsed;
            }
          }
        }
      }

      writeGenresConfig(config);
      const dataStatus = await regenerateArtistsData();
      return NextResponse.json(
        { ok: true, config: readGenresConfig(), dataStatus },
        { headers: { "Cache-Control": "no-store" } },
      );
    }

    return NextResponse.json({ error: "Unsupported update type" }, { status: 400 });
  } catch (error) {
    console.error("Failed to update genres config:", error);
    return NextResponse.json({ error: "Failed to update genres config" }, { status: 500 });
  }
}
