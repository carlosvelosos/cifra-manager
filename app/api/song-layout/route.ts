import { NextResponse } from "next/server";
import {
  getSongColumnOverride,
  SONG_COLUMN_COUNTS,
  writeSongColumnOverride,
  type SongColumnCount,
} from "@/lib/song-layout-config";

export const dynamic = "force-dynamic";

function isValidSlug(value: unknown): value is string {
  return typeof value === "string" && /^[a-zA-Z0-9]+(?:-[a-zA-Z0-9]+)*$/.test(value);
}

function isColumnCount(value: unknown): value is SongColumnCount | null {
  return value === null ||
    (typeof value === "number" && SONG_COLUMN_COUNTS.includes(value as SongColumnCount));
}

export async function POST(request: Request) {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json({ error: "Not available" }, { status: 404 });
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const { artistSlug, songSlug, columnCount } = body;

    if (!isValidSlug(artistSlug) || !isValidSlug(songSlug) || !isColumnCount(columnCount)) {
      return NextResponse.json({ error: "Invalid song layout request" }, { status: 400 });
    }

    writeSongColumnOverride(artistSlug, songSlug, columnCount);
    return NextResponse.json(
      { ok: true, columnCount },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("Failed to update song layout:", error);
    return NextResponse.json({ error: "Failed to update song layout" }, { status: 500 });
  }
}

export async function GET(request: Request) {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json({ error: "Not available" }, { status: 404 });
  }

  const url = new URL(request.url);
  const artistSlug = url.searchParams.get("artistSlug");
  const songSlug = url.searchParams.get("songSlug");

  if (!isValidSlug(artistSlug) || !isValidSlug(songSlug)) {
    return NextResponse.json({ error: "Invalid song layout request" }, { status: 400 });
  }

  return NextResponse.json(
    { columnCount: getSongColumnOverride(artistSlug, songSlug) },
    { headers: { "Cache-Control": "no-store" } },
  );
}
