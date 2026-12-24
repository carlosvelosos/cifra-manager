"use client";

import React, { useMemo, useState } from "react";
import {
  Clock,
  ListPlus,
  Plus,
  Save,
  Trash2,
  X,
  Check,
  AlertCircle,
} from "lucide-react";
import { artistsData } from "@/lib/artists-data";
import {
  formatTimestamp,
  parseChapterLines,
  parseTimestampInput,
  type VideoSetlistKind,
  type VideoSetlistTrack,
} from "@/lib/video-setlists";
import type { ResolvedVideoSetlist } from "@/lib/video-setlists-server";

interface SongOption {
  artistSlug: string;
  artistName: string;
  songSlug: string;
  songTitle: string;
  searchKey: string;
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

function buildSongOptions(): SongOption[] {
  const options: SongOption[] = [];
  for (const artist of artistsData) {
    for (const song of artist.songs) {
      const parts = song.href.split("/").filter(Boolean);
      if (parts.length < 3) continue;
      const artistSlug = parts[1];
      const songSlug = parts[2];
      options.push({
        artistSlug,
        artistName: artist.name,
        songSlug,
        songTitle: song.title,
        searchKey: normalizeForMatch(
          `${artist.name} ${song.title} ${artistSlug} ${songSlug}`,
        ),
      });
    }
  }
  return options;
}

function bestMatchSong(label: string, options: SongOption[]): SongOption | null {
  const normalized = normalizeForMatch(label);
  if (!normalized) return null;

  let best: { option: SongOption; score: number } | null = null;
  for (const option of options) {
    const titleNorm = normalizeForMatch(option.songTitle);
    const artistNorm = normalizeForMatch(option.artistName);
    let score = 0;

    if (normalized === titleNorm || normalized === `${artistNorm} ${titleNorm}`) {
      score = 100;
    } else if (normalized.includes(titleNorm) && titleNorm.length >= 4) {
      score = 70 + (normalized.includes(artistNorm) ? 20 : 0);
    } else if (titleNorm.includes(normalized) && normalized.length >= 4) {
      score = 55;
    } else {
      const tokens = normalized.split(" ").filter((t) => t.length >= 3);
      if (tokens.length > 0) {
        const hits = tokens.filter((t) => option.searchKey.includes(t)).length;
        const ratio = hits / tokens.length;
        if (ratio >= 0.7 && hits >= 2) {
          score = Math.round(ratio * 50);
        }
      }
    }

    if (score > 0 && (!best || score > best.score)) {
      best = { option, score };
    }
  }

  return best && best.score >= 50 ? best.option : null;
}

interface EditableTrack {
  id: string;
  timeText: string;
  artistSlug: string | null;
  songSlug: string | null;
  label: string;
  keyNote: string;
  note: string;
  sectionsText: string;
}

function toEditableTracks(setlist: ResolvedVideoSetlist): EditableTrack[] {
  return setlist.tracks.map((track) => ({
    id: track.id,
    timeText: formatTimestamp(track.startSeconds),
    artistSlug: track.artistSlug,
    songSlug: track.songSlug,
    label: track.label || "",
    keyNote: track.keyNote || "",
    note: track.note || "",
    sectionsText: (track.sections || []).join(", "),
  }));
}

interface VideoSetlistEditorProps {
  setlist: ResolvedVideoSetlist;
  currentTime: number;
  onSaved: (updated: ResolvedVideoSetlist) => void;
  onClose: () => void;
}

export default function VideoSetlistEditor({
  setlist,
  currentTime,
  onSaved,
  onClose,
}: VideoSetlistEditorProps) {
  const songOptions = useMemo(() => buildSongOptions(), []);

  const [title, setTitle] = useState(setlist.title);
  const [videoInput, setVideoInput] = useState(setlist.videoId);
  const [kind, setKind] = useState<VideoSetlistKind>(setlist.kind);
  const [leadSeconds, setLeadSeconds] = useState<number>(
    setlist.leadSeconds ?? 2,
  );
  const [tracks, setTracks] = useState<EditableTrack[]>(() =>
    toEditableTracks(setlist),
  );
  const [activeSongPickerId, setActiveSongPickerId] = useState<string | null>(
    null,
  );
  const [songQuery, setSongQuery] = useState("");
  const [showChapterImport, setShowChapterImport] = useState(false);
  const [chapterText, setChapterText] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedToast, setSavedToast] = useState(false);

  const filteredSongOptions = useMemo(() => {
    const q = normalizeForMatch(songQuery);
    if (!q) return songOptions.slice(0, 30);
    return songOptions
      .filter((opt) => opt.searchKey.includes(q))
      .slice(0, 30);
  }, [songOptions, songQuery]);

  const updateTrack = (id: string, patch: Partial<EditableTrack>) => {
    setTracks((prev) =>
      prev.map((track) => (track.id === id ? { ...track, ...patch } : track)),
    );
  };

  const addTrackAtCurrentTime = () => {
    const nextId = `t${Date.now().toString(36)}`;
    setTracks((prev) => [
      ...prev,
      {
        id: nextId,
        timeText: formatTimestamp(currentTime),
        artistSlug: null,
        songSlug: null,
        label: "",
        keyNote: "",
        note: "",
        sectionsText: "",
      },
    ]);
    setActiveSongPickerId(nextId);
    setSongQuery("");
  };

  const removeTrack = (id: string) => {
    setTracks((prev) => prev.filter((track) => track.id !== id));
  };

  const handleImportChapters = () => {
    const parsed = parseChapterLines(chapterText);
    if (parsed.length === 0) {
      setError("No valid timestamps found. Use lines like `00:00 Song Name`.");
      return;
    }

    const imported: EditableTrack[] = parsed.map((chapter, idx) => {
      const match = bestMatchSong(chapter.label, songOptions);
      return {
        id: `c${Date.now().toString(36)}_${idx}`,
        timeText: formatTimestamp(chapter.startSeconds),
        artistSlug: match?.artistSlug ?? null,
        songSlug: match?.songSlug ?? null,
        label: match ? "" : chapter.label,
        keyNote: "",
        note: "",
        sectionsText: "",
      };
    });

    setTracks(imported);
    setShowChapterImport(false);
    setChapterText("");
    setError(null);
  };

  const handleSave = async () => {
    setError(null);
    const parsedTracks: VideoSetlistTrack[] = [];

    for (let i = 0; i < tracks.length; i += 1) {
      const t = tracks[i];
      const seconds = parseTimestampInput(t.timeText);
      if (seconds === null) {
        setError(`Track #${i + 1} has an invalid timestamp "${t.timeText}".`);
        return;
      }

      const sections = t.sectionsText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);

      parsedTracks.push({
        id: t.id || `t${i + 1}`,
        startSeconds: seconds,
        artistSlug: t.artistSlug,
        songSlug: t.songSlug,
        label: t.label.trim() || undefined,
        keyNote: t.keyNote.trim() || undefined,
        note: t.note.trim() || undefined,
        sections: sections.length > 0 ? sections : undefined,
      });
    }

    setIsSaving(true);
    try {
      const response = await fetch("/api/video-setlists", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: setlist.slug,
          title,
          videoId: videoInput,
          kind,
          leadSeconds,
          channel: setlist.channel,
          description: setlist.description,
          tracks: parsedTracks,
        }),
      });
      const data = (await response.json()) as {
        setlist?: ResolvedVideoSetlist;
        error?: string;
      };
      if (!response.ok || !data.setlist) {
        throw new Error(data.error || "Failed to save setlist");
      }
      onSaved(data.setlist);
      setTracks(toEditableTracks(data.setlist));
      setSavedToast(true);
      window.setTimeout(() => setSavedToast(false), 1800);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to save setlist");
    } finally {
      setIsSaving(false);
    }
  };

  const findOption = (artistSlug: string | null, songSlug: string | null) =>
    artistSlug && songSlug
      ? songOptions.find(
          (o) => o.artistSlug === artistSlug && o.songSlug === songSlug,
        )
      : undefined;

  return (
    <div className="flex flex-col h-full min-h-0 bg-background">
      <div className="flex items-center justify-between gap-2 px-3 py-2 border-b bg-muted/40">
        <span className="text-xs font-semibold uppercase tracking-wide text-foreground">
          Edit Setlist (Dev)
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleSave}
            disabled={isSaving}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-primary text-primary-foreground text-xs font-medium hover:opacity-90 disabled:opacity-50"
          >
            {savedToast ? (
              <>
                <Check className="w-3.5 h-3.5" />
                Saved
              </>
            ) : (
              <>
                <Save className="w-3.5 h-3.5" />
                {isSaving ? "Saving..." : "Save"}
              </>
            )}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted"
            title="Done editing"
            aria-label="Done editing"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {error && (
          <div className="flex items-start gap-2 rounded-lg border border-destructive/40 bg-destructive/10 p-2 text-xs text-destructive">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        {/* Setlist metadata */}
        <div className="space-y-2 rounded-lg border p-2.5 bg-muted/20">
          <div>
            <label className="block text-[11px] font-medium text-muted-foreground mb-1">
              Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-md border bg-background px-2 py-1 text-xs"
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[11px] font-medium text-muted-foreground mb-1">
                YouTube URL / ID
              </label>
              <input
                type="text"
                value={videoInput}
                onChange={(e) => setVideoInput(e.target.value)}
                className="w-full rounded-md border bg-background px-2 py-1 text-xs font-mono"
              />
            </div>
            <div>
              <label className="block text-[11px] font-medium text-muted-foreground mb-1">
                Type / Lead (s)
              </label>
              <div className="flex gap-1">
                <select
                  value={kind}
                  onChange={(e) => setKind(e.target.value as VideoSetlistKind)}
                  className="flex-1 rounded-md border bg-background px-1.5 py-1 text-xs"
                >
                  <option value="concert">Concert</option>
                  <option value="session">Session</option>
                  <option value="medley">Medley</option>
                </select>
                <input
                  type="number"
                  min={0}
                  max={10}
                  value={leadSeconds}
                  onChange={(e) =>
                    setLeadSeconds(Math.max(0, Math.min(10, Number(e.target.value) || 0)))
                  }
                  className="w-12 rounded-md border bg-background px-1.5 py-1 text-xs text-center"
                  title="Switch chords N seconds before timestamp"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Actions: Add at current time & Import Chapters */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={addTrackAtCurrentTime}
            className="flex-1 inline-flex items-center justify-center gap-1 rounded-md border bg-background hover:bg-muted px-2 py-1.5 text-xs font-medium"
          >
            <Plus className="w-3.5 h-3.5" />
            Add at {formatTimestamp(currentTime)}
          </button>
          <button
            type="button"
            onClick={() => setShowChapterImport((v) => !v)}
            className="inline-flex items-center gap-1 rounded-md border bg-background hover:bg-muted px-2 py-1.5 text-xs font-medium"
            title="Paste YouTube description timestamps"
          >
            <ListPlus className="w-3.5 h-3.5" />
            Chapters
          </button>
        </div>

        {showChapterImport && (
          <div className="rounded-lg border p-2.5 bg-muted/30 space-y-2">
            <label className="block text-[11px] font-medium text-muted-foreground">
              Paste YouTube timestamps (e.g. <code>00:00 Song Name</code>)
            </label>
            <textarea
              rows={5}
              value={chapterText}
              onChange={(e) => setChapterText(e.target.value)}
              placeholder={"00:00 Intro\n00:45 Saudosa Maloca\n04:12 Evidências"}
              className="w-full rounded-md border bg-background p-2 text-xs font-mono"
            />
            <div className="flex justify-end gap-1.5">
              <button
                type="button"
                onClick={() => setShowChapterImport(false)}
                className="px-2 py-1 rounded-md text-xs text-muted-foreground hover:bg-muted"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleImportChapters}
                className="px-2.5 py-1 rounded-md bg-primary text-primary-foreground text-xs font-medium"
              >
                Parse & Replace Tracks
              </button>
            </div>
          </div>
        )}

        {/* Tracks list */}
        <div className="space-y-2">
          {tracks.map((track, idx) => {
            const linked = findOption(track.artistSlug, track.songSlug);
            const isPicking = activeSongPickerId === track.id;

            return (
              <div
                key={track.id}
                className="rounded-lg border bg-card p-2.5 space-y-2 text-xs"
              >
                <div className="flex items-center gap-1.5">
                  <span className="text-[11px] font-mono text-muted-foreground w-5">
                    #{idx + 1}
                  </span>
                  <input
                    type="text"
                    value={track.timeText}
                    onChange={(e) =>
                      updateTrack(track.id, { timeText: e.target.value })
                    }
                    className="w-16 rounded border bg-background px-1.5 py-1 font-mono text-xs"
                    placeholder="0:00"
                    aria-label="Track start timestamp"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      updateTrack(track.id, {
                        timeText: formatTimestamp(currentTime),
                      })
                    }
                    className="inline-flex items-center gap-1 rounded border px-1.5 py-1 text-[11px] hover:bg-muted"
                    title="Stamp current video time"
                  >
                    <Clock className="w-3 h-3" />
                    Now
                  </button>
                  <div className="flex-1" />
                  <button
                    type="button"
                    onClick={() => removeTrack(track.id)}
                    className="p-1 rounded text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                    title="Remove track"
                    aria-label="Remove track"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Song link selector */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-1">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveSongPickerId(isPicking ? null : track.id);
                        setSongQuery("");
                      }}
                      className="flex-1 text-left truncate rounded border bg-background px-2 py-1 hover:bg-muted/50"
                    >
                      {linked ? (
                        <span>
                          <span className="font-medium">{linked.songTitle}</span>
                          <span className="text-muted-foreground">
                            {" "}
                            — {linked.artistName}
                          </span>
                        </span>
                      ) : (
                        <span className="text-muted-foreground italic">
                          Interlude / Unlinked song (click to pick)
                        </span>
                      )}
                    </button>
                    {linked && (
                      <button
                        type="button"
                        onClick={() =>
                          updateTrack(track.id, {
                            artistSlug: null,
                            songSlug: null,
                          })
                        }
                        className="px-1.5 py-1 rounded border text-[11px] text-muted-foreground hover:bg-muted"
                        title="Unlink song"
                      >
                        Clear
                      </button>
                    )}
                  </div>

                  {isPicking && (
                    <div className="rounded-md border bg-background p-1.5 space-y-1 shadow-sm">
                      <input
                        type="text"
                        value={songQuery}
                        onChange={(e) => setSongQuery(e.target.value)}
                        placeholder="Search library song or artist..."
                        className="w-full rounded border px-2 py-1 text-xs"
                        autoFocus
                      />
                      <div className="max-h-36 overflow-y-auto divide-y">
                        {filteredSongOptions.map((opt) => (
                          <button
                            key={`${opt.artistSlug}/${opt.songSlug}`}
                            type="button"
                            onClick={() => {
                              updateTrack(track.id, {
                                artistSlug: opt.artistSlug,
                                songSlug: opt.songSlug,
                              });
                              setActiveSongPickerId(null);
                            }}
                            className="w-full text-left px-2 py-1 hover:bg-muted flex flex-col"
                          >
                            <span className="font-medium truncate">
                              {opt.songTitle}
                            </span>
                            <span className="text-[10px] text-muted-foreground truncate">
                              {opt.artistName}
                            </span>
                          </button>
                        ))}
                        {filteredSongOptions.length === 0 && (
                          <div className="px-2 py-2 text-[11px] text-muted-foreground">
                            No matching songs in library.
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* Label (for unlinked or custom display) + Key Note */}
                <div className="grid grid-cols-2 gap-1.5">
                  <input
                    type="text"
                    value={track.label}
                    onChange={(e) =>
                      updateTrack(track.id, { label: e.target.value })
                    }
                    placeholder="Custom label (optional)"
                    className="rounded border bg-background px-2 py-1 text-[11px]"
                  />
                  <input
                    type="text"
                    value={track.keyNote}
                    onChange={(e) =>
                      updateTrack(track.id, { keyNote: e.target.value })
                    }
                    placeholder="Key / Capo (e.g. Capo 2)"
                    className="rounded border bg-background px-2 py-1 text-[11px]"
                  />
                </div>

                {/* Performance note + Section filter */}
                <div className="grid grid-cols-2 gap-1.5">
                  <input
                    type="text"
                    value={track.note}
                    onChange={(e) =>
                      updateTrack(track.id, { note: e.target.value })
                    }
                    placeholder="Cue note (e.g. 1st verse + chorus)"
                    className="rounded border bg-background px-2 py-1 text-[11px]"
                  />
                  <input
                    type="text"
                    value={track.sectionsText}
                    onChange={(e) =>
                      updateTrack(track.id, { sectionsText: e.target.value })
                    }
                    placeholder="Sections (e.g. Intro, Refrão)"
                    className="rounded border bg-background px-2 py-1 text-[11px]"
                  />
                </div>
              </div>
            );
          })}

          {tracks.length === 0 && (
            <p className="text-xs text-muted-foreground text-center py-6">
              No tracks yet. Click &ldquo;Add at current time&rdquo; or import
              YouTube chapters above.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
