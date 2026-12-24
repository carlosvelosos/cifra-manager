import { NextResponse } from "next/server";
import { parseYouTubeInput, isValidYouTubeVideoId } from "@/lib/song-videos";
import {
  isValidSetlistSlug,
  slugifySetlistTitle,
  type VideoSetlistKind,
  type VideoSetlistTrack,
} from "@/lib/video-setlists";
import {
  deleteVideoSetlistConfig,
  getAllVideoSetlistsServer,
  loadResolvedVideoSetlist,
  writeVideoSetlistConfig,
} from "@/lib/video-setlists-server";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json({ error: "Not available" }, { status: 404 });
  }

  const url = new URL(request.url);
  const slug = url.searchParams.get("slug");

  if (slug) {
    if (!isValidSetlistSlug(slug)) {
      return NextResponse.json({ error: "Invalid setlist slug" }, { status: 400 });
    }
    const setlist = loadResolvedVideoSetlist(slug);
    if (!setlist) {
      return NextResponse.json({ error: "Setlist not found" }, { status: 404 });
    }
    return NextResponse.json(
      { setlist },
      { headers: { "Cache-Control": "no-store" } },
    );
  }

  return NextResponse.json(
    { setlists: getAllVideoSetlistsServer() },
    { headers: { "Cache-Control": "no-store" } },
  );
}

export async function POST(request: Request) {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json({ error: "Not available" }, { status: 404 });
  }

  try {
    const body = (await request.json()) as Record<string, unknown>;
    const rawTitle = typeof body.title === "string" ? body.title.trim() : "";
    const rawSlug =
      typeof body.slug === "string" && body.slug.trim()
        ? body.slug.trim().toLowerCase()
        : slugifySetlistTitle(rawTitle);

    if (!rawTitle) {
      return NextResponse.json({ error: "Title is required" }, { status: 400 });
    }

    if (!isValidSetlistSlug(rawSlug)) {
      return NextResponse.json(
        { error: "Invalid slug (use lowercase letters, numbers, and hyphens)" },
        { status: 400 },
      );
    }

    let videoId: string | null = null;
    if (typeof body.videoUrl === "string" && body.videoUrl.trim()) {
      videoId = parseYouTubeInput(body.videoUrl)?.videoId ?? null;
    } else if (typeof body.videoId === "string" && body.videoId.trim()) {
      videoId = isValidYouTubeVideoId(body.videoId.trim())
        ? body.videoId.trim()
        : parseYouTubeInput(body.videoId)?.videoId ?? null;
    }

    if (!videoId) {
      return NextResponse.json(
        { error: "Please provide a valid YouTube URL or 11-character video ID" },
        { status: 400 },
      );
    }

    const kind: VideoSetlistKind =
      body.kind === "concert" || body.kind === "session" || body.kind === "medley"
        ? body.kind
        : "concert";

    const leadSeconds =
      typeof body.leadSeconds === "number" && Number.isFinite(body.leadSeconds)
        ? Math.max(0, Math.min(10, Math.floor(body.leadSeconds)))
        : 2;

    const tracks = Array.isArray(body.tracks)
      ? (body.tracks as VideoSetlistTrack[])
      : [];

    writeVideoSetlistConfig({
      slug: rawSlug,
      title: rawTitle,
      videoId,
      kind,
      channel: typeof body.channel === "string" ? body.channel.trim() || undefined : undefined,
      description:
        typeof body.description === "string"
          ? body.description.trim() || undefined
          : undefined,
      leadSeconds,
      tracks,
    });

    const resolved = loadResolvedVideoSetlist(rawSlug);
    return NextResponse.json(
      { ok: true, slug: rawSlug, setlist: resolved },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (error) {
    console.error("Failed to save video setlist:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to save video setlist" },
      { status: 500 },
    );
  }
}

export async function DELETE(request: Request) {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.json({ error: "Not available" }, { status: 404 });
  }

  const url = new URL(request.url);
  const slug = url.searchParams.get("slug");

  if (!isValidSetlistSlug(slug)) {
    return NextResponse.json({ error: "Invalid setlist slug" }, { status: 400 });
  }

  const deleted = deleteVideoSetlistConfig(slug);
  if (!deleted) {
    return NextResponse.json({ error: "Setlist not found" }, { status: 404 });
  }

  return NextResponse.json(
    { ok: true, slug },
    { headers: { "Cache-Control": "no-store" } },
  );
}
