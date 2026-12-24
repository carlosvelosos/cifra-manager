import { NextResponse } from "next/server";
import {
  isValidYouTubeVideoId,
  parseYouTubeInput,
  type SongVideoConfig,
} from "@/lib/song-videos";
import {
  getSongVideoServer,
  writeSongVideoConfig,
} from "@/lib/song-videos-server";

export const dynamic = "force-dynamic";

function isValidSlug(value: unknown): value is string {
  return (
    typeof value === "string" && /^[a-zA-Z0-9]+(?:-[a-zA-Z0-9]+)*$/.test(value)
  );
}

export async function GET(request: Request) {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json({ error: "Not available" }, { status: 404 });
  }

  const url = new URL(request.url);
  const artistSlug = url.searchParams.get("artistSlug");
  const songSlug = url.searchParams.get("songSlug");

  if (!isValidSlug(artistSlug) || !isValidSlug(songSlug)) {
    return NextResponse.json(
      { error: "Invalid song video request" },
      { status: 400 },
    );
  }

  return NextResponse.json(
    { video: getSongVideoServer(artistSlug, songSlug) },
    { headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(request: Request) {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json({ error: "Not available" }, { status: 404 });
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const { artistSlug, songSlug, url, videoId, startSeconds } = body;

    if (!isValidSlug(artistSlug) || !isValidSlug(songSlug)) {
      return NextResponse.json(
        { error: "Invalid artist or song slug" },
        { status: 400 },
      );
    }

    let resolved: SongVideoConfig | null = null;
    if (typeof url === "string" && url.trim()) {
      resolved = parseYouTubeInput(url);
    } else if (isValidYouTubeVideoId(videoId)) {
      resolved = { videoId };
    }

    if (!resolved) {
      return NextResponse.json(
        { error: "Please provide a valid YouTube URL or 11-character video ID" },
        { status: 400 },
      );
    }

    if (
      typeof startSeconds === "number" &&
      Number.isFinite(startSeconds) &&
      startSeconds > 0
    ) {
      resolved = { ...resolved, startSeconds: Math.floor(startSeconds) };
    }

    writeSongVideoConfig(artistSlug, songSlug, resolved);
    return NextResponse.json(
      { ok: true, video: resolved },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("Failed to update song video:", error);
    return NextResponse.json(
      { error: "Failed to update song video" },
      { status: 500 },
    );
  }
}

export async function DELETE(request: Request) {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json({ error: "Not available" }, { status: 404 });
  }

  try {
    const url = new URL(request.url);
    let artistSlug: unknown = url.searchParams.get("artistSlug");
    let songSlug: unknown = url.searchParams.get("songSlug");

    if (!artistSlug || !songSlug) {
      const body = (await request.json().catch(() => ({}))) as Record<
        string,
        unknown
      >;
      artistSlug = body.artistSlug;
      songSlug = body.songSlug;
    }

    if (!isValidSlug(artistSlug) || !isValidSlug(songSlug)) {
      return NextResponse.json(
        { error: "Invalid artist or song slug" },
        { status: 400 },
      );
    }

    writeSongVideoConfig(artistSlug, songSlug, null);
    return NextResponse.json(
      { ok: true, video: null },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("Failed to delete song video:", error);
    return NextResponse.json(
      { error: "Failed to delete song video" },
      { status: 500 },
    );
  }
}
