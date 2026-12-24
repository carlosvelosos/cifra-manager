"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ListMusic,
  Play,
  Plus,
  Search,
  Trash2,
  X,
  Youtube,
} from "lucide-react";
import {
  formatTimestamp,
  getYouTubeThumbnailUrl,
  parseChapterLines,
  slugifySetlistTitle,
  type VideoSetlistConfig,
  type VideoSetlistKind,
} from "@/lib/video-setlists";
import { artistsData } from "@/lib/artists-data";

interface VideosIndexClientProps {
  initialSetlists: VideoSetlistConfig[];
}

function normalizeForMatch(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export default function VideosIndexClient({
  initialSetlists,
}: VideosIndexClientProps) {
  const router = useRouter();
  const isDev = process.env.NODE_ENV === "development";

  const [setlists, setSetlists] = useState<VideoSetlistConfig[]>(initialSetlists);
  const [kindFilter, setKindFilter] = useState<VideoSetlistKind | "all">("all");
  const [search, setSearch] = useState("");

  // Dev create form
  const [showCreate, setShowCreate] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newVideoUrl, setNewVideoUrl] = useState("");
  const [newKind, setNewKind] = useState<VideoSetlistKind>("medley");
  const [newChapters, setNewChapters] = useState("");
  const [createError, setCreateError] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  const songLookup = useMemo(() => {
    const entries: Array<{
      artistSlug: string;
      artistName: string;
      songSlug: string;
      songTitle: string;
      titleNorm: string;
      artistNorm: string;
    }> = [];
    for (const artist of artistsData) {
      for (const song of artist.songs) {
        const parts = song.href.split("/").filter(Boolean);
        if (parts.length < 3) continue;
        entries.push({
          artistSlug: parts[1],
          artistName: artist.name,
          songSlug: parts[2],
          songTitle: song.title,
          titleNorm: normalizeForMatch(song.title),
          artistNorm: normalizeForMatch(artist.name),
        });
      }
    }
    return entries;
  }, []);

  const filtered = useMemo(() => {
    const q = normalizeForMatch(search);
    return setlists.filter((item) => {
      if (kindFilter !== "all" && item.kind !== kindFilter) return false;
      if (!q) return true;
      const haystack = normalizeForMatch(
        `${item.title} ${item.channel || ""} ${item.tracks
          .map((t) => `${t.label || ""} ${t.artistSlug || ""} ${t.songSlug || ""}`)
          .join(" ")}`,
      );
      return haystack.includes(q);
    });
  }, [setlists, kindFilter, search]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreateError(null);

    const parsedChapters = parseChapterLines(newChapters);
    const tracks = parsedChapters.map((ch, idx) => {
      const labelNorm = normalizeForMatch(ch.label);
      const match = songLookup.find(
        (s) =>
          (s.titleNorm.length >= 4 && labelNorm.includes(s.titleNorm)) ||
          labelNorm === `${s.artistNorm} ${s.titleNorm}`,
      );
      return {
        id: `t${idx + 1}`,
        startSeconds: ch.startSeconds,
        artistSlug: match?.artistSlug ?? null,
        songSlug: match?.songSlug ?? null,
        label: match ? undefined : ch.label,
      };
    });

    setIsCreating(true);
    try {
      const response = await fetch("/api/video-setlists", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: slugifySetlistTitle(newTitle),
          title: newTitle.trim(),
          videoUrl: newVideoUrl.trim(),
          kind: newKind,
          leadSeconds: 2,
          tracks,
        }),
      });
      const data = (await response.json()) as {
        slug?: string;
        error?: string;
      };
      if (!response.ok || !data.slug) {
        throw new Error(data.error || "Unable to create video setlist");
      }
      router.push(`/videos/${data.slug}`);
    } catch (err) {
      setCreateError(
        err instanceof Error ? err.message : "Failed to create video setlist",
      );
    } finally {
      setIsCreating(false);
    }
  };

  const handleDelete = async (slug: string, title: string) => {
    if (!window.confirm(`Delete video setlist "${title}"?`)) return;
    const response = await fetch(
      `/api/video-setlists?slug=${encodeURIComponent(slug)}`,
      { method: "DELETE" },
    );
    if (response.ok) {
      setSetlists((prev) => prev.filter((item) => item.slug !== slug));
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Youtube className="w-6 h-6 text-red-500" />
            <h1 className="text-2xl font-bold tracking-tight">
              Video Setlists
            </h1>
          </div>
          <p className="text-sm text-muted-foreground">
            Practice along with full concerts, sessions, and medleys — chords
            and lyrics switch automatically as the YouTube video plays.
          </p>
        </div>

        {isDev && (
          <button
            type="button"
            onClick={() => setShowCreate((v) => !v)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-primary text-primary-foreground px-4 py-2 text-sm font-medium hover:opacity-90"
          >
            {showCreate ? (
              <>
                <X className="w-4 h-4" />
                Close
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" />
                New Video Setlist
              </>
            )}
          </button>
        )}
      </div>

      {/* Dev Create Setlist Form */}
      {isDev && showCreate && (
        <form
          onSubmit={handleCreate}
          className="rounded-2xl border bg-card p-5 space-y-4 shadow-sm"
        >
          <h2 className="text-sm font-semibold">Create Video Setlist (Dev)</h2>
          {createError && (
            <div className="flex items-center gap-2 rounded-lg border border-destructive/40 bg-destructive/10 p-2.5 text-xs text-destructive">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{createError}</span>
            </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">
                Title *
              </label>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Pagode Acústico - Pot-Pourri"
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">
                YouTube URL or Video ID *
              </label>
              <input
                type="text"
                required
                value={newVideoUrl}
                onChange={(e) => setNewVideoUrl(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=..."
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">
                Video Type
              </label>
              <select
                value={newKind}
                onChange={(e) => setNewKind(e.target.value as VideoSetlistKind)}
                className="w-full rounded-lg border bg-background px-3 py-2 text-sm"
              >
                <option value="medley">Medley / Pot-Pourri</option>
                <option value="concert">Full Concert</option>
                <option value="session">Acoustic Session</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-muted-foreground mb-1">
              YouTube Chapters / Tracklist (optional — you can also stamp
              timestamps live in the player)
            </label>
            <textarea
              rows={4}
              value={newChapters}
              onChange={(e) => setNewChapters(e.target.value)}
              placeholder={"00:00 Saudosa Maloca\n03:45 Evidências\n07:20 Deixa a Vida Me Levar"}
              className="w-full rounded-lg border bg-background p-3 text-xs font-mono"
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowCreate(false)}
              className="px-3 py-1.5 rounded-lg text-sm text-muted-foreground hover:bg-muted"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isCreating}
              className="px-4 py-1.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 disabled:opacity-50"
            >
              {isCreating ? "Creating..." : "Create & Open Player"}
            </button>
          </div>
        </form>
      )}

      {/* Filter & Search Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5">
          {(["all", "medley", "concert", "session"] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setKindFilter(k)}
              className={`px-3 py-1 rounded-full border text-xs font-medium capitalize transition-colors ${
                kindFilter === k
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-background text-muted-foreground hover:bg-muted"
              }`}
            >
              {k === "all" ? "All" : k}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search setlists or songs..."
            className="w-full rounded-xl border bg-background pl-9 pr-3 py-1.5 text-sm"
          />
        </div>
      </div>

      {/* Setlist Grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((item) => (
            <div
              key={item.slug}
              className="group rounded-2xl border bg-card overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col"
            >
              <Link href={`/videos/${item.slug}`} className="relative block aspect-video bg-black overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={getYouTubeThumbnailUrl(item.videoId)}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                <span className="absolute top-2.5 left-2.5 rounded-full bg-black/75 text-white px-2.5 py-0.5 text-[11px] font-medium capitalize">
                  {item.kind}
                </span>
                <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-black/75 text-white px-2.5 py-0.5 text-[11px] font-medium">
                  <ListMusic className="w-3 h-3" />
                  {item.tracks.length} track{item.tracks.length === 1 ? "" : "s"}
                </span>
              </Link>

              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <div className="space-y-1.5">
                  <Link
                    href={`/videos/${item.slug}`}
                    className="font-semibold text-base leading-snug hover:underline block"
                  >
                    {item.title}
                  </Link>
                  {item.tracks.length > 0 && (
                    <ul className="space-y-0.5 text-xs text-muted-foreground">
                      {item.tracks.slice(0, 4).map((t) => (
                        <li key={t.id} className="truncate">
                          <span className="font-mono text-[11px] mr-1.5">
                            {formatTimestamp(t.startSeconds)}
                          </span>
                          {t.label ||
                            (t.songSlug
                              ? t.songSlug.replace(/-/g, " ")
                              : "Interlude")}
                        </li>
                      ))}
                      {item.tracks.length > 4 && (
                        <li className="text-[11px] italic">
                          +{item.tracks.length - 4} more...
                        </li>
                      )}
                    </ul>
                  )}
                </div>

                <div className="flex items-center justify-between pt-2 border-t">
                  <Link
                    href={`/videos/${item.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    Start practicing
                  </Link>
                  {isDev && (
                    <button
                      type="button"
                      onClick={() => handleDelete(item.slug, item.title)}
                      className="p-1 rounded-md text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                      title="Delete setlist"
                      aria-label={`Delete ${item.title}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed p-12 text-center space-y-3 bg-muted/20">
          <Youtube className="w-10 h-10 mx-auto text-muted-foreground" />
          <h2 className="text-base font-semibold">
            {setlists.length === 0
              ? "No video setlists yet"
              : "No setlists match your filter"}
          </h2>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            {setlists.length === 0
              ? "Add a multi-song YouTube concert or medley using the add-video-setlist skill, or create one right here in dev mode."
              : "Try clearing your search or switching the video type filter."}
          </p>
        </div>
      )}
    </div>
  );
}
