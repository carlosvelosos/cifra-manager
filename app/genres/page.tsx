"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Check,
  Loader2,
  Music,
  Pencil,
  RotateCcw,
  Search,
  Tag,
  Users,
  X,
} from "lucide-react";
import { artistsData, type Artist } from "@/lib/artists-data";
import {
  computeGenreCounts,
  isGenreId,
  matchesGenreQuery,
  normalizeText,
  type GenreId,
} from "@/lib/genres";
import { GenreBadge, GenrePicker } from "@/components/genre-badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type ViewMode = "artists" | "songs";

interface LiveGenreState {
  artistGenres: Record<string, GenreId[]>;
  songGenreOverrides: Record<string, GenreId[]>;
  editable: boolean;
}

function GenresExplorerContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialGenreParam = searchParams.get("genre");
  const initialSelected: GenreId[] =
    initialGenreParam && isGenreId(initialGenreParam)
      ? [initialGenreParam]
      : [];

  const [selectedGenres, setSelectedGenres] = useState<GenreId[]>(initialSelected);
  const [showUncategorizedOnly, setShowUncategorizedOnly] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [viewMode, setViewMode] = useState<ViewMode>("artists");
  const [editMode, setEditMode] = useState(false);
  const [editingSongHref, setEditingSongHref] = useState<string | null>(null);
  const [savingKey, setSavingKey] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const [liveConfig, setLiveConfig] = useState<LiveGenreState>(() => {
    const artistGenres: Record<string, GenreId[]> = {};
    for (const artist of artistsData) {
      if (artist.genres.length > 0) {
        artistGenres[artist.id] = [...artist.genres];
      }
    }
    return {
      artistGenres,
      songGenreOverrides: {},
      editable: false,
    };
  });

  // Sync URL ?genre= changes
  useEffect(() => {
    const param = searchParams.get("genre");
    if (param && isGenreId(param)) {
      setSelectedGenres((prev) =>
        prev.length === 1 && prev[0] === param ? prev : [param],
      );
      setShowUncategorizedOnly(false);
    }
  }, [searchParams]);

  // Load live config & dev editability from /api/genres
  useEffect(() => {
    let cancelled = false;
    fetch("/api/genres", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data) {
          setLiveConfig({
            artistGenres: data.artistGenres ?? {},
            songGenreOverrides: data.songGenreOverrides ?? {},
            editable: Boolean(data.editable),
          });
        }
      })
      .catch(() => {
        // Fallback to static artistsData
      });
    return () => {
      cancelled = true;
    };
  }, []);

  // Merge live genre config over static artistsData
  const resolvedArtists: Artist[] = useMemo(() => {
    return artistsData.map((artist) => {
      const artistGenres = liveConfig.artistGenres[artist.id] ?? [];
      return {
        ...artist,
        genres: artistGenres,
        songs: artist.songs.map((song) => ({
          ...song,
          genres: liveConfig.songGenreOverrides[song.href] ?? artistGenres,
        })),
      };
    });
  }, [liveConfig]);

  const { counts, uncategorizedArtistCount, uncategorizedSongCount } = useMemo(
    () => computeGenreCounts(resolvedArtists),
    [resolvedArtists],
  );

  const totalArtists = resolvedArtists.length;
  const totalSongs = useMemo(
    () => resolvedArtists.reduce((sum, a) => sum + a.songs.length, 0),
    [resolvedArtists],
  );

  const toggleGenreFilter = (genreId: GenreId) => {
    setShowUncategorizedOnly(false);
    const next = selectedGenres.includes(genreId)
      ? selectedGenres.filter((id) => id !== genreId)
      : [...selectedGenres, genreId];

    setSelectedGenres(next);
    if (next.length === 1) {
      router.replace(`/genres?genre=${next[0]}`, { scroll: false });
    } else {
      router.replace("/genres", { scroll: false });
    }
  };

  const clearFilters = () => {
    setSelectedGenres([]);
    setShowUncategorizedOnly(false);
    setSearchTerm("");
    router.replace("/genres", { scroll: false });
  };

  const filteredArtists = useMemo(() => {
    const q = normalizeText(searchTerm);

    return resolvedArtists
      .map((artist) => {
        const artistMatchesGenre = showUncategorizedOnly
          ? artist.genres.length === 0
          : selectedGenres.length === 0 ||
            selectedGenres.some((g) => artist.genres.includes(g));

        const matchingSongs = artist.songs.filter((song) => {
          const songMatchesGenre = showUncategorizedOnly
            ? song.genres.length === 0
            : selectedGenres.length === 0 ||
              selectedGenres.some((g) => song.genres.includes(g));

          if (!songMatchesGenre) return false;
          if (!q) return true;

          return (
            normalizeText(song.title).includes(q) ||
            normalizeText(artist.name).includes(q) ||
            matchesGenreQuery(song.genres, q)
          );
        });

        const artistMatchesQuery =
          !q ||
          normalizeText(artist.name).includes(q) ||
          matchesGenreQuery(artist.genres, q);

        if (matchingSongs.length === 0 && !(artistMatchesGenre && artistMatchesQuery && editMode)) {
          return null;
        }

        return {
          ...artist,
          songs: matchingSongs,
        };
      })
      .filter((item): item is Artist => item !== null);
  }, [resolvedArtists, selectedGenres, showUncategorizedOnly, searchTerm, editMode]);

  const flatSongs = useMemo(() => {
    return filteredArtists.flatMap((artist) =>
      artist.songs.map((song) => ({
        ...song,
        artistId: artist.id,
        artistName: artist.name,
        artistHref: artist.href,
        artistGenres: artist.genres,
        hasOverride: Boolean(liveConfig.songGenreOverrides[song.href]),
      })),
    );
  }, [filteredArtists, liveConfig.songGenreOverrides]);

  const showToast = (type: "success" | "error", message: string) => {
    setFeedback({ type, message });
    setTimeout(() => {
      setFeedback((prev) => (prev?.message === message ? null : prev));
    }, 3000);
  };

  const handleArtistGenresChange = async (artistSlug: string, nextGenres: GenreId[]) => {
    setSavingKey(`artist:${artistSlug}`);
    try {
      const res = await fetch("/api/genres", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "artist",
          artistSlug,
          genres: nextGenres,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to update artist genres");
      }
      setLiveConfig((prev) => ({
        ...prev,
        artistGenres: data.config.artistGenres,
        songGenreOverrides: data.config.songGenreOverrides,
      }));
      showToast("success", `Updated genres for ${artistSlug}`);
    } catch (error) {
      showToast(
        "error",
        error instanceof Error ? error.message : "Failed to update artist genres",
      );
    } finally {
      setSavingKey(null);
    }
  };

  const handleSongGenreOverrideChange = async (
    songHref: string,
    nextGenres: GenreId[] | null,
  ) => {
    setSavingKey(`song:${songHref}`);
    try {
      const res = await fetch("/api/genres", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "song",
          songHref,
          genres: nextGenres,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to update song genre");
      }
      setLiveConfig((prev) => ({
        ...prev,
        artistGenres: data.config.artistGenres,
        songGenreOverrides: data.config.songGenreOverrides,
      }));
      showToast(
        "success",
        nextGenres === null
          ? "Reset song to inherit artist genres"
          : "Updated song genre override",
      );
    } catch (error) {
      showToast(
        "error",
        error instanceof Error ? error.message : "Failed to update song genre",
      );
    } finally {
      setSavingKey(null);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2.5">
            <Tag className="h-7 w-7 text-amber-600" />
            Music Genres
          </h1>
          <p className="text-sm text-gray-600 mt-1">
            Browse {totalSongs} songs across {totalArtists} artists by genre.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {liveConfig.editable && (
            <Button
              variant={editMode ? "default" : "outline"}
              size="sm"
              onClick={() => {
                setEditMode((prev) => !prev);
                setEditingSongHref(null);
              }}
              className="gap-1.5"
            >
              {editMode ? (
                <>
                  <Check className="h-4 w-4" />
                  Done Editing
                </>
              ) : (
                <>
                  <Pencil className="h-4 w-4" />
                  Edit Genres
                </>
              )}
            </Button>
          )}
        </div>
      </div>

      {/* Feedback Banner */}
      {feedback && (
        <div
          className={`rounded-lg border px-4 py-2.5 text-sm flex items-center justify-between ${
            feedback.type === "success"
              ? "bg-emerald-50 border-emerald-200 text-emerald-800"
              : "bg-red-50 border-red-200 text-red-800"
          }`}
        >
          <span>{feedback.message}</span>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            className="opacity-70 hover:opacity-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Genre Filter Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        <button
          type="button"
          onClick={clearFilters}
          className={`text-left rounded-xl border p-3.5 transition-all ${
            selectedGenres.length === 0 && !showUncategorizedOnly
              ? "border-gray-900 bg-gray-900 text-white shadow-sm"
              : "border-gray-200 bg-white hover:border-gray-300 text-gray-800"
          }`}
        >
          <div className="font-semibold text-sm">All Genres</div>
          <div
            className={`text-xs mt-1 ${
              selectedGenres.length === 0 && !showUncategorizedOnly
                ? "text-gray-300"
                : "text-gray-500"
            }`}
          >
            {totalSongs} songs · {totalArtists} artists
          </div>
        </button>

        {counts.map(({ genre, artistCount, songCount }) => {
          const isActive = selectedGenres.includes(genre.id);
          return (
            <button
              key={genre.id}
              type="button"
              onClick={() => toggleGenreFilter(genre.id)}
              className={`text-left rounded-xl border p-3.5 transition-all ${
                isActive
                  ? "border-gray-900 bg-gray-50 ring-2 ring-gray-900/15 shadow-sm"
                  : "border-gray-200 bg-white hover:border-gray-300"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <GenreBadge genreId={genre.id} active={isActive} size="sm" showDot />
              </div>
              <div className="text-xs text-gray-500 mt-2">
                {songCount} {songCount === 1 ? "song" : "songs"} · {artistCount}{" "}
                {artistCount === 1 ? "artist" : "artists"}
              </div>
            </button>
          );
        })}

        {uncategorizedArtistCount > 0 && (
          <button
            type="button"
            onClick={() => {
              setSelectedGenres([]);
              setShowUncategorizedOnly((prev) => !prev);
            }}
            className={`text-left rounded-xl border p-3.5 transition-all ${
              showUncategorizedOnly
                ? "border-gray-900 bg-gray-50 ring-2 ring-gray-900/15 shadow-sm"
                : "border-dashed border-gray-300 bg-white hover:border-gray-400"
            }`}
          >
            <div className="font-semibold text-sm text-gray-700">Uncategorized</div>
            <div className="text-xs text-gray-500 mt-1">
              {uncategorizedSongCount} songs · {uncategorizedArtistCount} artists
            </div>
          </button>
        )}
      </div>

      {/* Search + View Mode Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="h-4 w-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <Input
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Filter by song, artist, or genre..."
            className="pl-9 pr-8"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => setSearchTerm("")}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500 mr-1">
            Showing {flatSongs.length} {flatSongs.length === 1 ? "song" : "songs"} in{" "}
            {filteredArtists.length} {filteredArtists.length === 1 ? "artist" : "artists"}
          </span>
          <div className="inline-flex rounded-lg border border-gray-200 bg-white p-0.5">
            <button
              type="button"
              onClick={() => setViewMode("artists")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                viewMode === "artists"
                  ? "bg-gray-900 text-white"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              <Users className="h-3.5 w-3.5" />
              By Artist
            </button>
            <button
              type="button"
              onClick={() => setViewMode("songs")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${
                viewMode === "songs"
                  ? "bg-gray-900 text-white"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              <Music className="h-3.5 w-3.5" />
              All Songs
            </button>
          </div>
        </div>
      </div>

      {/* Results */}
      {filteredArtists.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center text-gray-500 space-y-3">
            <p className="text-sm">No songs match the current genre filter and search.</p>
            <Button variant="outline" size="sm" onClick={clearFilters}>
              Clear filters
            </Button>
          </CardContent>
        </Card>
      ) : viewMode === "artists" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredArtists.map((artist) => {
            const isSavingArtist = savingKey === `artist:${artist.id}`;
            return (
              <Card key={artist.id} className="overflow-hidden">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <CardTitle className="text-base">
                        <Link
                          prefetch={false}
                          href={artist.href}
                          className="hover:text-blue-600 transition-colors"
                        >
                          {artist.name}
                        </Link>
                      </CardTitle>
                      <p className="text-xs text-gray-500 mt-0.5">
                        {artist.songs.length}{" "}
                        {artist.songs.length === 1 ? "song" : "songs"}
                      </p>
                    </div>
                    {isSavingArtist && (
                      <Loader2 className="h-4 w-4 animate-spin text-gray-400 shrink-0" />
                    )}
                  </div>

                  {editMode ? (
                    <div className="pt-2">
                      <p className="text-[11px] font-medium text-gray-500 mb-1.5">
                        Artist genres (inherited by songs):
                      </p>
                      <GenrePicker
                        selected={artist.genres}
                        disabled={isSavingArtist}
                        onChange={(next) => handleArtistGenresChange(artist.id, next)}
                      />
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {artist.genres.length > 0 ? (
                        artist.genres.map((genreId) => (
                          <GenreBadge
                            key={genreId}
                            genreId={genreId}
                            size="xs"
                            active={selectedGenres.includes(genreId)}
                            onClick={() => toggleGenreFilter(genreId)}
                          />
                        ))
                      ) : (
                        <span className="text-xs text-gray-400 italic">Uncategorized</span>
                      )}
                    </div>
                  )}
                </CardHeader>

                <CardContent className="pt-0">
                  <ul className="divide-y divide-gray-100">
                    {artist.songs.map((song) => {
                      const hasOverride = Boolean(
                        liveConfig.songGenreOverrides[song.href],
                      );
                      const isEditingSong = editingSongHref === song.href;
                      const isSavingSong = savingKey === `song:${song.href}`;

                      return (
                        <li key={song.href} className="py-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <Link
                              prefetch={false}
                              href={song.href}
                              className="text-sm text-gray-700 hover:text-blue-600 transition-colors truncate"
                            >
                              {song.title}
                            </Link>
                            <div className="flex items-center gap-1.5 shrink-0">
                              {hasOverride && !isEditingSong && (
                                <span className="text-[10px] text-amber-700 bg-amber-50 border border-amber-200 rounded px-1.5 py-0.5">
                                  override
                                </span>
                              )}
                              {editMode && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setEditingSongHref(
                                      isEditingSong ? null : song.href,
                                    )
                                  }
                                  className="text-xs text-gray-400 hover:text-gray-700 p-1"
                                  title="Override genres for this song"
                                >
                                  <Tag className="h-3.5 w-3.5" />
                                </button>
                              )}
                            </div>
                          </div>

                          {editMode && isEditingSong && (
                            <div className="mt-2 mb-1 p-2.5 rounded-lg bg-gray-50 border border-gray-200 space-y-2">
                              <div className="flex items-center justify-between">
                                <span className="text-[11px] font-medium text-gray-600">
                                  Song-level genre override
                                </span>
                                {hasOverride && (
                                  <button
                                    type="button"
                                    disabled={isSavingSong}
                                    onClick={() =>
                                      handleSongGenreOverrideChange(song.href, null)
                                    }
                                    className="inline-flex items-center gap-1 text-[11px] text-gray-500 hover:text-gray-800"
                                  >
                                    <RotateCcw className="h-3 w-3" />
                                    Reset to artist
                                  </button>
                                )}
                              </div>
                              <GenrePicker
                                selected={song.genres}
                                disabled={isSavingSong}
                                onChange={(next) =>
                                  handleSongGenreOverrideChange(
                                    song.href,
                                    next.length > 0 ? next : null,
                                  )
                                }
                              />
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      ) : (
        <Card>
          <CardContent className="p-0">
            <ul className="divide-y divide-gray-100">
              {flatSongs.map((song) => {
                const isEditingSong = editingSongHref === song.href;
                const isSavingSong = savingKey === `song:${song.href}`;

                return (
                  <li key={song.href} className="px-4 py-3 hover:bg-gray-50/70 transition-colors">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="min-w-0">
                        <Link
                          prefetch={false}
                          href={song.href}
                          className="text-sm font-medium text-gray-900 hover:text-blue-600 transition-colors"
                        >
                          {song.title}
                        </Link>
                        <div className="text-xs text-gray-500">
                          <Link
                            prefetch={false}
                            href={song.artistHref}
                            className="hover:underline"
                          >
                            {song.artistName}
                          </Link>
                        </div>
                      </div>

                      <div className="flex items-center flex-wrap gap-1.5">
                        {song.genres.map((genreId) => (
                          <GenreBadge
                            key={genreId}
                            genreId={genreId}
                            size="xs"
                            active={selectedGenres.includes(genreId)}
                            onClick={() => toggleGenreFilter(genreId)}
                          />
                        ))}
                        {song.hasOverride && (
                          <span className="text-[10px] text-amber-700 bg-amber-50 border border-amber-200 rounded px-1.5 py-0.5">
                            override
                          </span>
                        )}
                        {editMode && (
                          <button
                            type="button"
                            onClick={() =>
                              setEditingSongHref(isEditingSong ? null : song.href)
                            }
                            className="text-xs text-gray-400 hover:text-gray-700 p-1"
                            title="Override genres for this song"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    {editMode && isEditingSong && (
                      <div className="mt-2.5 p-2.5 rounded-lg bg-gray-50 border border-gray-200 space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-medium text-gray-600">
                            Song-level genre override
                          </span>
                          {song.hasOverride && (
                            <button
                              type="button"
                              disabled={isSavingSong}
                              onClick={() =>
                                handleSongGenreOverrideChange(song.href, null)
                              }
                              className="inline-flex items-center gap-1 text-[11px] text-gray-500 hover:text-gray-800"
                            >
                              <RotateCcw className="h-3 w-3" />
                              Reset to artist
                            </button>
                          )}
                        </div>
                        <GenrePicker
                          selected={song.genres}
                          disabled={isSavingSong}
                          onChange={(next) =>
                            handleSongGenreOverrideChange(
                              song.href,
                              next.length > 0 ? next : null,
                            )
                          }
                        />
                      </div>
                    )}
                  </li>
                );
              })}
            </ul>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

export default function GenresPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-6xl mx-auto px-4 py-12 flex items-center justify-center text-gray-500 gap-2">
          <Loader2 className="h-5 w-5 animate-spin" />
          Loading genres...
        </div>
      }
    >
      <GenresExplorerContent />
    </Suspense>
  );
}
