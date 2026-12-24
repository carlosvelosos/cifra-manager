"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  ListMusic,
  Lock,
  Music2,
  PanelLeftClose,
  PanelLeftOpen,
  Pause,
  Pencil,
  Play,
  Radio,
  Repeat,
  RotateCcw,
  RotateCw,
  SkipBack,
  SkipForward,
  Youtube,
} from "lucide-react";
import CifraDisplay from "@/components/cifra-display";
import FloatingMenu from "@/components/floating-menu";
import VideoSetlistEditor from "@/components/video-setlist-editor";
import { useVideo } from "@/lib/video-context";
import { getYouTubeEmbedHost, getYouTubeWatchUrl } from "@/lib/song-videos";
import {
  findActiveTrackIndex,
  formatTimestamp,
  getTrackEndSeconds,
} from "@/lib/video-setlists";
import type {
  ResolvedVideoSetlist,
  ResolvedVideoSetlistTrack,
} from "@/lib/video-setlists-server";

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  getPlayerState: () => number;
  setPlaybackRate: (rate: number) => void;
  getPlaybackRate: () => number;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement | string,
    options: {
      host?: string;
      videoId: string;
      width?: string | number;
      height?: string | number;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayerInstance }) => void;
        onStateChange?: (event: { data: number; target: YTPlayerInstance }) => void;
        onError?: (event: { data: number }) => void;
        onPlaybackRateChange?: (event: { data: number }) => void;
      };
    },
  ) => YTPlayerInstance;
  PlayerState: {
    UNSTARTED: number;
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
    CUED: number;
  };
}

let ytApiPromise: Promise<YTNamespace> | null = null;

function loadYouTubeIframeApi(): Promise<YTNamespace> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("YouTube API requires a browser"));
  }
  if (window.YT?.Player) {
    return Promise.resolve(window.YT as unknown as YTNamespace);
  }
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise<YTNamespace>((resolve, reject) => {
    const previousCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previousCallback?.();
      if (window.YT?.Player) {
        resolve(window.YT as unknown as YTNamespace);
      } else {
        ytApiPromise = null;
        reject(new Error("YouTube IFrame API failed to initialize"));
      }
    };

    const existingScript = document.querySelector(
      'script[src="https://www.youtube.com/iframe_api"]',
    );
    if (!existingScript) {
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      script.onerror = () => {
        ytApiPromise = null;
        reject(new Error("Failed to load YouTube IFrame API script"));
      };
      document.head.appendChild(script);
    }
  });

  return ytApiPromise;
}

const SPEED_OPTIONS = [0.5, 0.75, 0.85, 1] as const;
const SEEK_STEP_SECONDS = 5;
const UP_NEXT_WINDOW_SECONDS = 10;

function getTrackDisplayTitle(track: ResolvedVideoSetlistTrack): string {
  if (track.label) return track.label;
  if (track.song?.title) return track.song.title;
  if (track.artistSlug && track.songSlug) {
    return `${track.artistSlug} / ${track.songSlug}`;
  }
  return "Interlude";
}

interface VideoSetlistPlayerProps {
  initialSetlist: ResolvedVideoSetlist;
}

export default function VideoSetlistPlayer({
  initialSetlist,
}: VideoSetlistPlayerProps) {
  const { embedMode } = useVideo();
  const isDev = process.env.NODE_ENV === "development";

  const [setlist, setSetlist] = useState<ResolvedVideoSetlist>(initialSetlist);
  const [isPanelOpen, setIsPanelOpen] = useState(true);
  const [isEditing, setIsEditing] = useState(false);

  const [isReady, setIsReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [embedErrorCode, setEmbedErrorCode] = useState<number | null>(null);

  const [followVideo, setFollowVideo] = useState(true);
  const [loopCurrentTrack, setLoopCurrentTrack] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number>(
    initialSetlist.tracks.length > 0 ? 0 : -1,
  );

  const playerMountRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const activeTrackRowRef = useRef<HTMLButtonElement | null>(null);

  const followVideoRef = useRef(followVideo);
  followVideoRef.current = followVideo;
  const loopCurrentTrackRef = useRef(loopCurrentTrack);
  loopCurrentTrackRef.current = loopCurrentTrack;
  const activeIndexRef = useRef(activeIndex);
  activeIndexRef.current = activeIndex;
  const setlistRef = useRef(setlist);
  setlistRef.current = setlist;
  const durationRef = useRef(duration);
  durationRef.current = duration;

  const activeTrack =
    activeIndex >= 0 && activeIndex < setlist.tracks.length
      ? setlist.tracks[activeIndex]
      : null;

  const nextTrack =
    activeIndex >= 0 && activeIndex + 1 < setlist.tracks.length
      ? setlist.tracks[activeIndex + 1]
      : null;

  // Scroll active track into view gently inside the side panel
  useEffect(() => {
    if (isPanelOpen && !isEditing && activeTrackRowRef.current) {
      activeTrackRowRef.current.scrollIntoView({
        block: "nearest",
        behavior: "smooth",
      });
    }
  }, [activeIndex, isPanelOpen, isEditing]);

  // Mount YouTube IFrame Player (stays mounted even when side panel collapses)
  useEffect(() => {
    let cancelled = false;
    setIsReady(false);
    setIsPlaying(false);
    setEmbedErrorCode(null);

    loadYouTubeIframeApi()
      .then((YT) => {
        if (cancelled || !playerMountRef.current) return;

        playerMountRef.current.innerHTML = "";
        const targetDiv = document.createElement("div");
        targetDiv.className = "w-full h-full";
        playerMountRef.current.appendChild(targetDiv);

        const instance = new YT.Player(targetDiv, {
          host: getYouTubeEmbedHost(embedMode),
          videoId: setlist.videoId,
          width: "100%",
          height: "100%",
          playerVars: {
            autoplay: 0,
            playsinline: 1,
            rel: 0,
            modestbranding: 1,
            origin: window.location.origin,
          },
          events: {
            onReady: (event) => {
              if (cancelled) return;
              setIsReady(true);
              setEmbedErrorCode(null);
              const dur = event.target.getDuration();
              if (Number.isFinite(dur) && dur > 0) {
                setDuration(dur);
              }
            },
            onStateChange: (event) => {
              if (cancelled) return;
              setIsPlaying(event.data === YT.PlayerState.PLAYING);
              const dur = event.target.getDuration();
              if (Number.isFinite(dur) && dur > 0) {
                setDuration(dur);
              }
              if (
                event.data === YT.PlayerState.ENDED &&
                loopCurrentTrackRef.current
              ) {
                const currentTrack =
                  setlistRef.current.tracks[activeIndexRef.current];
                if (currentTrack) {
                  event.target.seekTo(currentTrack.startSeconds, true);
                  event.target.playVideo();
                }
              }
            },
            onPlaybackRateChange: (event) => {
              if (!cancelled && typeof event.data === "number") {
                setPlaybackRate(event.data);
              }
            },
            onError: (event) => {
              if (!cancelled) {
                setEmbedErrorCode(event.data);
                setIsPlaying(false);
              }
            },
          },
        });

        playerRef.current = instance;
      })
      .catch((err) => {
        if (!cancelled) {
          console.error("Failed to initialize YouTube setlist player:", err);
          setEmbedErrorCode(-1);
        }
      });

    return () => {
      cancelled = true;
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch {
          // Ignore destroy errors
        }
        playerRef.current = null;
      }
      if (playerMountRef.current) {
        playerMountRef.current.innerHTML = "";
      }
    };
  }, [setlist.videoId, embedMode]);

  // Poll currentTime every 250ms for auto-sync & loop-current-track
  useEffect(() => {
    if (!isReady) return;

    const timer = window.setInterval(() => {
      const player = playerRef.current;
      if (!player) return;
      try {
        const now = player.getCurrentTime();
        const dur = player.getDuration();
        if (Number.isFinite(dur) && dur > 0) {
          setDuration(dur);
        }
        if (!Number.isFinite(now)) return;
        setCurrentTime(now);

        const currentSetlist = setlistRef.current;
        const tracks = currentSetlist.tracks;
        if (tracks.length === 0) return;

        // Enforce Loop Current Song if enabled
        if (loopCurrentTrackRef.current) {
          const idx = activeIndexRef.current;
          const currentTrack = tracks[idx];
          if (currentTrack) {
            const endSec = getTrackEndSeconds(
              tracks,
              idx,
              durationRef.current,
            );
            if (endSec !== null && now >= endSec - 0.15) {
              player.seekTo(currentTrack.startSeconds, true);
              setCurrentTime(currentTrack.startSeconds);
              return;
            }
          }
        }

        // Auto-follow active track
        if (followVideoRef.current) {
          const matchedIndex = findActiveTrackIndex(
            tracks,
            now,
            currentSetlist.leadSeconds ?? 2,
          );
          if (matchedIndex !== -1 && matchedIndex !== activeIndexRef.current) {
            setActiveIndex(matchedIndex);
          }
        }
      } catch {
        // Ignore transient player errors during seek/destroy
      }
    }, 250);

    return () => window.clearInterval(timer);
  }, [isReady]);

  // Actions
  const togglePlayPause = useCallback(() => {
    const player = playerRef.current;
    if (!player || !isReady) return;
    if (isPlaying) {
      player.pauseVideo();
    } else {
      player.playVideo();
    }
  }, [isPlaying, isReady]);

  const seekBy = useCallback(
    (delta: number) => {
      const player = playerRef.current;
      if (!player || !isReady) return;
      const now = player.getCurrentTime();
      const target = Math.max(
        0,
        Math.min(duration > 0 ? duration : Infinity, now + delta),
      );
      player.seekTo(target, true);
      setCurrentTime(target);
    },
    [duration, isReady],
  );

  const jumpToTrack = useCallback(
    (index: number) => {
      const targetTrack = setlist.tracks[index];
      if (!targetTrack) return;
      setActiveIndex(index);
      const player = playerRef.current;
      if (player && isReady) {
        player.seekTo(targetTrack.startSeconds, true);
        setCurrentTime(targetTrack.startSeconds);
        player.playVideo();
      }
    },
    [setlist.tracks, isReady],
  );

  const stepTrack = useCallback(
    (direction: -1 | 1) => {
      if (setlist.tracks.length === 0) return;
      const next = Math.max(
        0,
        Math.min(setlist.tracks.length - 1, activeIndex + direction),
      );
      jumpToTrack(next);
    },
    [activeIndex, setlist.tracks.length, jumpToTrack],
  );

  const applySpeed = useCallback(
    (nextRate: number) => {
      setPlaybackRate(nextRate);
      if (playerRef.current && isReady) {
        playerRef.current.setPlaybackRate(nextRate);
      }
    },
    [isReady],
  );

  const stepSpeed = useCallback(
    (direction: -1 | 1) => {
      const idx = SPEED_OPTIONS.findIndex(
        (r) => Math.abs(r - playbackRate) < 0.01,
      );
      const currentIdx = idx === -1 ? SPEED_OPTIONS.length - 1 : idx;
      const nextIdx = Math.max(
        0,
        Math.min(SPEED_OPTIONS.length - 1, currentIdx + direction),
      );
      applySpeed(SPEED_OPTIONS[nextIdx]);
    },
    [applySpeed, playbackRate],
  );

  const cycleSpeed = useCallback(() => {
    const idx = SPEED_OPTIONS.findIndex(
      (r) => Math.abs(r - playbackRate) < 0.01,
    );
    const next = SPEED_OPTIONS[(idx + 1) % SPEED_OPTIONS.length];
    applySpeed(next);
  }, [applySpeed, playbackRate]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        target?.isContentEditable
      ) {
        return;
      }
      if (e.ctrlKey || e.altKey || e.metaKey) return;

      if (e.code === "Space") {
        e.preventDefault();
        togglePlayPause();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        seekBy(-SEEK_STEP_SECONDS);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        seekBy(SEEK_STEP_SECONDS);
      } else if (e.key === "[") {
        e.preventDefault();
        stepSpeed(-1);
      } else if (e.key === "]") {
        e.preventDefault();
        stepSpeed(1);
      } else if (e.key === "l" || e.key === "L") {
        e.preventDefault();
        setLoopCurrentTrack((prev) => !prev);
      } else if (e.key === "f" || e.key === "F") {
        e.preventDefault();
        setFollowVideo((prev) => !prev);
      } else if (e.key === "b" || e.key === "B") {
        e.preventDefault();
        setIsPanelOpen((prev) => !prev);
      } else if (e.key === "n" || e.key === "N") {
        e.preventDefault();
        stepTrack(1);
      } else if (e.key === "p" || e.key === "P") {
        e.preventDefault();
        stepTrack(-1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [togglePlayPause, seekBy, stepSpeed, stepTrack]);

  // Next-up countdown calculation
  const secondsUntilNext = useMemo(() => {
    if (!nextTrack || !followVideo || loopCurrentTrack) return null;
    const diff = nextTrack.startSeconds - currentTime;
    if (diff > 0 && diff <= UP_NEXT_WINDOW_SECONDS) {
      return Math.ceil(diff);
    }
    return null;
  }, [nextTrack, followVideo, loopCurrentTrack, currentTime]);

  const isEmbedBlocked = embedErrorCode === 101 || embedErrorCode === 150;

  const headerMeta = activeTrack ? (
    <div className="flex flex-wrap items-center gap-1.5 text-xs">
      <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 font-mono text-[11px] text-muted-foreground">
        #{activeIndex + 1}/{setlist.tracks.length} ·{" "}
        {formatTimestamp(activeTrack.startSeconds)}
      </span>
      {activeTrack.keyNote && (
        <span className="inline-flex items-center rounded-full bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-200 px-2.5 py-0.5 font-medium">
          {activeTrack.keyNote}
        </span>
      )}
      {activeTrack.note && (
        <span className="inline-flex items-center rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-200 px-2.5 py-0.5 font-medium">
          {activeTrack.note}
        </span>
      )}
      {activeTrack.sections && activeTrack.sections.length > 0 && (
        <span className="inline-flex items-center rounded-full bg-purple-100 dark:bg-purple-900/40 text-purple-800 dark:text-purple-200 px-2.5 py-0.5 font-medium">
          Sections: {activeTrack.sections.join(", ")}
        </span>
      )}
      {activeTrack.song && (
        <Link
          href={`/artists/${activeTrack.song.artistSlug}/${activeTrack.song.songSlug}`}
          target="_blank"
          className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground underline-offset-2 hover:underline ml-1"
        >
          Full song
          <ExternalLink className="w-3 h-3" />
        </Link>
      )}
    </div>
  ) : null;

  return (
    <div className="flex min-h-[calc(100vh-2rem)] w-full gap-4">
      {/* Collapsible Docked Side Panel (iframe stays mounted when collapsed so audio continues) */}
      <aside
        id="video-setlist-panel"
        aria-label="Video setlist player and tracklist"
        className={`shrink-0 flex flex-col rounded-2xl border bg-card text-card-foreground shadow-sm overflow-hidden transition-all duration-200 sticky top-4 h-[calc(100vh-2rem)] ${
          isPanelOpen
            ? "w-[340px] lg:w-[380px] opacity-100"
            : "w-0 border-0 opacity-0 pointer-events-none"
        }`}
      >
        {/* Panel Top Header */}
        <div className="flex items-center justify-between gap-2 px-3 py-2.5 border-b bg-muted/30">
          <div className="flex items-center gap-2 min-w-0">
            <Link
              href="/videos"
              className="p-1 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted shrink-0"
              title="All video setlists"
              aria-label="Back to all video setlists"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div className="min-w-0">
              <h1 className="text-sm font-semibold truncate">{setlist.title}</h1>
              <p className="text-[11px] text-muted-foreground capitalize">
                {setlist.kind} · {setlist.tracks.length} track
                {setlist.tracks.length === 1 ? "" : "s"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {isDev && (
              <button
                type="button"
                onClick={() => setIsEditing((v) => !v)}
                className={`p-1.5 rounded-lg text-xs transition-colors ${
                  isEditing
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
                title="Edit setlist timestamps & tracks"
                aria-label="Edit setlist"
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsPanelOpen(false)}
              className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
              title="Collapse side panel (B)"
              aria-label="Collapse side panel"
              aria-expanded={isPanelOpen}
              aria-controls="video-setlist-panel"
            >
              <PanelLeftClose className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Embedded YouTube Player */}
        <div className="relative aspect-video w-full bg-black shrink-0">
          <div ref={playerMountRef} className="w-full h-full" />

          {embedErrorCode !== null && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-background/95 p-4 text-center">
              <AlertCircle className="w-5 h-5 text-amber-500" />
              <p className="text-xs font-medium">
                {isEmbedBlocked
                  ? "This YouTube video blocks embedded playback."
                  : "Unable to load this YouTube video."}
              </p>
              <a
                href={getYouTubeWatchUrl({ videoId: setlist.videoId })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-primary text-primary-foreground text-xs font-medium"
              >
                Open on YouTube
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          )}
        </div>

        {/* Practice Controls Bar */}
        <div className="px-3 py-2 border-b space-y-2 bg-background shrink-0">
          <div className="flex items-center justify-between gap-1">
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => stepTrack(-1)}
                disabled={activeIndex <= 0}
                className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-35"
                title="Previous song (P)"
                aria-label="Previous song"
              >
                <SkipBack className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => seekBy(-SEEK_STEP_SECONDS)}
                disabled={!isReady}
                className="inline-flex items-center gap-0.5 px-1.5 py-1 rounded-lg text-xs font-mono text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-35"
                title="Back 5s (←)"
                aria-label="Back 5 seconds"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>5</span>
              </button>
              <button
                type="button"
                onClick={togglePlayPause}
                disabled={!isReady}
                className="p-2 rounded-xl bg-primary text-primary-foreground hover:opacity-90 disabled:opacity-40"
                title={isPlaying ? "Pause (Space)" : "Play (Space)"}
                aria-label={isPlaying ? "Pause" : "Play"}
              >
                {isPlaying ? (
                  <Pause className="w-4 h-4" />
                ) : (
                  <Play className="w-4 h-4 fill-current" />
                )}
              </button>
              <button
                type="button"
                onClick={() => seekBy(SEEK_STEP_SECONDS)}
                disabled={!isReady}
                className="inline-flex items-center gap-0.5 px-1.5 py-1 rounded-lg text-xs font-mono text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-35"
                title="Forward 5s (→)"
                aria-label="Forward 5 seconds"
              >
                <span>5</span>
                <RotateCw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => stepTrack(1)}
                disabled={
                  activeIndex < 0 || activeIndex >= setlist.tracks.length - 1
                }
                className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-35"
                title="Next song (N)"
                aria-label="Next song"
              >
                <SkipForward className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-mono text-muted-foreground">
                {formatTimestamp(currentTime)}
                {duration > 0 ? ` / ${formatTimestamp(duration)}` : ""}
              </span>
              <button
                type="button"
                onClick={cycleSpeed}
                className="px-1.5 py-0.5 rounded-md border text-[11px] font-mono hover:bg-muted"
                title="Playback speed ([ / ])"
              >
                {playbackRate}x
              </button>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setFollowVideo((prev) => !prev)}
              className={`flex-1 inline-flex items-center justify-center gap-1.5 px-2 py-1 rounded-lg border text-xs font-medium transition-colors ${
                followVideo
                  ? "bg-emerald-50 dark:bg-emerald-950/50 border-emerald-300 dark:border-emerald-700 text-emerald-700 dark:text-emerald-300"
                  : "bg-background text-muted-foreground hover:bg-muted"
              }`}
              title="Automatically switch chords as the video plays (F)"
            >
              {followVideo ? (
                <Radio className="w-3.5 h-3.5" />
              ) : (
                <Lock className="w-3.5 h-3.5" />
              )}
              <span>{followVideo ? "Following video" : "Follow paused"}</span>
            </button>
            <button
              type="button"
              onClick={() => setLoopCurrentTrack((prev) => !prev)}
              disabled={!activeTrack}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-xs font-medium transition-colors disabled:opacity-40 ${
                loopCurrentTrack
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-background text-muted-foreground hover:bg-muted"
              }`}
              title="Loop current song (L)"
            >
              <Repeat className="w-3.5 h-3.5" />
              <span>Loop song</span>
            </button>
          </div>
        </div>

        {/* Lower Panel: Either Dev Editor OR Scrollable Setlist Tracklist */}
        <div className="flex-1 min-h-0 overflow-hidden flex flex-col">
          {isEditing && isDev ? (
            <VideoSetlistEditor
              setlist={setlist}
              currentTime={currentTime}
              onSaved={(updated) => {
                setSetlist(updated);
                if (updated.tracks.length === 0) {
                  setActiveIndex(-1);
                } else if (activeIndex >= updated.tracks.length || activeIndex < 0) {
                  setActiveIndex(0);
                }
              }}
              onClose={() => setIsEditing(false)}
            />
          ) : (
            <div className="flex-1 overflow-y-auto divide-y">
              {setlist.tracks.map((track, idx) => {
                const isActive = idx === activeIndex;
                const trackEnd = getTrackEndSeconds(
                  setlist.tracks,
                  idx,
                  duration,
                );
                const progressPct =
                  isActive &&
                  trackEnd !== null &&
                  trackEnd > track.startSeconds
                    ? Math.max(
                        0,
                        Math.min(
                          100,
                          ((currentTime - track.startSeconds) /
                            (trackEnd - track.startSeconds)) *
                            100,
                        ),
                      )
                    : 0;

                return (
                  <button
                    key={track.id}
                    ref={isActive ? activeTrackRowRef : null}
                    type="button"
                    onClick={() => jumpToTrack(idx)}
                    className={`relative w-full text-left px-3 py-2.5 transition-colors hover:bg-muted/60 ${
                      isActive ? "bg-primary/10" : ""
                    }`}
                  >
                    {isActive && progressPct > 0 && (
                      <div
                        className="absolute bottom-0 left-0 h-0.5 bg-primary transition-[width] duration-200"
                        style={{ width: `${progressPct}%` }}
                      />
                    )}
                    <div className="flex items-start gap-2.5">
                      <span
                        className={`font-mono text-[11px] pt-0.5 shrink-0 ${
                          isActive
                            ? "text-primary font-semibold"
                            : "text-muted-foreground"
                        }`}
                      >
                        {formatTimestamp(track.startSeconds)}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`text-xs truncate ${
                              isActive
                                ? "font-semibold text-foreground"
                                : track.song
                                  ? "font-medium text-foreground"
                                  : "text-muted-foreground italic"
                            }`}
                          >
                            {getTrackDisplayTitle(track)}
                          </span>
                        </div>
                        {(track.keyNote ||
                          track.note ||
                          (track.sections && track.sections.length > 0)) && (
                          <div className="flex flex-wrap gap-1 mt-1">
                            {track.keyNote && (
                              <span className="rounded bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-200 px-1.5 py-0.2 text-[10px] font-medium">
                                {track.keyNote}
                              </span>
                            )}
                            {track.note && (
                              <span className="rounded bg-blue-100 dark:bg-blue-900/40 text-blue-800 dark:text-blue-200 px-1.5 py-0.2 text-[10px]">
                                {track.note}
                              </span>
                            )}
                            {track.sections && track.sections.length > 0 && (
                              <span className="rounded bg-purple-100 dark:bg-purple-900/40 text-purple-800 dark:text-purple-200 px-1.5 py-0.2 text-[10px]">
                                {track.sections.join(", ")}
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}

              {setlist.tracks.length === 0 && (
                <div className="p-6 text-center space-y-2">
                  <ListMusic className="w-6 h-6 mx-auto text-muted-foreground" />
                  <p className="text-xs text-muted-foreground">
                    No tracks configured for this video yet.
                  </p>
                  {isDev && (
                    <button
                      type="button"
                      onClick={() => setIsEditing(true)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-medium"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      Add tracks
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </aside>

      {/* Main Cifra Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Collapsed Panel Mini-Bar */}
        {!isPanelOpen && (
          <div className="sticky top-2 z-30 mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border bg-background/95 backdrop-blur-sm px-3 py-2 shadow-sm">
            <div className="flex items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={() => setIsPanelOpen(true)}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-primary text-primary-foreground text-xs font-medium hover:opacity-90"
                title="Expand video & setlist panel (B)"
                aria-expanded={isPanelOpen}
                aria-controls="video-setlist-panel"
              >
                <PanelLeftOpen className="w-3.5 h-3.5" />
                <span>Setlist</span>
              </button>
              <Youtube className="w-4 h-4 text-red-500 shrink-0" />
              <span className="text-xs font-semibold truncate">
                {activeTrack ? getTrackDisplayTitle(activeTrack) : setlist.title}
              </span>
              <span className="text-[11px] font-mono text-muted-foreground shrink-0">
                {formatTimestamp(currentTime)}
              </span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => stepTrack(-1)}
                disabled={activeIndex <= 0}
                className="p-1 rounded-md hover:bg-muted disabled:opacity-35"
                title="Previous song (P)"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={togglePlayPause}
                disabled={!isReady}
                className="p-1.5 rounded-lg bg-primary text-primary-foreground disabled:opacity-40"
                title={isPlaying ? "Pause (Space)" : "Play (Space)"}
              >
                {isPlaying ? (
                  <Pause className="w-3.5 h-3.5" />
                ) : (
                  <Play className="w-3.5 h-3.5 fill-current" />
                )}
              </button>
              <button
                type="button"
                onClick={() => stepTrack(1)}
                disabled={
                  activeIndex < 0 || activeIndex >= setlist.tracks.length - 1
                }
                className="p-1 rounded-md hover:bg-muted disabled:opacity-35"
                title="Next song (N)"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setLoopCurrentTrack((prev) => !prev)}
                className={`p-1.5 rounded-md border text-xs ${
                  loopCurrentTrack
                    ? "bg-primary text-primary-foreground border-primary"
                    : "text-muted-foreground hover:bg-muted"
                }`}
                title="Loop current song (L)"
              >
                <Repeat className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}

        {/* Next-Up Countdown Banner */}
        <div aria-live="polite">
          {secondsUntilNext !== null && nextTrack && (
            <div className="mb-3 flex items-center justify-between gap-3 rounded-xl border border-amber-300 dark:border-amber-700 bg-amber-50 dark:bg-amber-950/50 px-4 py-2 text-xs text-amber-900 dark:text-amber-100 shadow-sm">
              <div className="flex items-center gap-2 min-w-0">
                <span className="inline-flex items-center justify-center rounded-full bg-amber-500 text-white font-mono font-bold px-2 py-0.5 text-[11px] shrink-0">
                  {secondsUntilNext}s
                </span>
                <span className="font-semibold truncate">
                  Next up: {getTrackDisplayTitle(nextTrack)}
                </span>
                {nextTrack.keyNote && (
                  <span className="rounded bg-amber-200/80 dark:bg-amber-900 px-1.5 py-0.5 text-[11px] font-medium shrink-0">
                    {nextTrack.keyNote}
                  </span>
                )}
                {nextTrack.song && nextTrack.song.firstChords.length > 0 && (
                  <span className="text-amber-800 dark:text-amber-200 font-mono shrink-0">
                    Starts: {nextTrack.song.firstChords.join(" · ")}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => jumpToTrack(activeIndex + 1)}
                className="text-[11px] font-medium underline underline-offset-2 shrink-0 hover:opacity-80"
              >
                Switch now
              </button>
            </div>
          )}
        </div>

        {/* Active Song Cifra OR Interlude Card */}
        {activeTrack?.song ? (
          <CifraDisplay
            key={`${activeTrack.id}-${activeTrack.song.artistSlug}-${activeTrack.song.songSlug}`}
            title={activeTrack.label || activeTrack.song.title}
            cifraData={activeTrack.song.cifraData}
            artistSlug={activeTrack.song.artistSlug}
            songSlug={activeTrack.song.songSlug}
            columnCountOverride={activeTrack.song.columnCountOverride}
            hideVideoPlayer={true}
            headerMeta={headerMeta}
          />
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center rounded-2xl border border-dashed p-10 text-center space-y-3 bg-muted/20">
            <Music2 className="w-10 h-10 text-muted-foreground" />
            <h2 className="text-xl font-semibold">
              {activeTrack
                ? getTrackDisplayTitle(activeTrack)
                : setlist.title}
            </h2>
            {activeTrack?.note && (
              <p className="text-sm text-muted-foreground max-w-md">
                {activeTrack.note}
              </p>
            )}
            {activeTrack && !activeTrack.song && (
              <p className="text-xs text-muted-foreground">
                This segment is not linked to a cifra in your library yet.
              </p>
            )}
            {nextTrack && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => jumpToTrack(activeIndex + 1)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary text-primary-foreground text-xs font-medium hover:opacity-90"
                >
                  Skip to {getTrackDisplayTitle(nextTrack)}
                  <SkipForward className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <FloatingMenu />
    </div>
  );
}
