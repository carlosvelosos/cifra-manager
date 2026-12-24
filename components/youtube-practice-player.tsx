"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Play,
  Pause,
  RotateCcw,
  RotateCw,
  SkipBack,
  Repeat,
  Minimize2,
  Maximize2,
  X,
  GripHorizontal,
  ExternalLink,
  Pencil,
  Trash2,
  Youtube,
  AlertCircle,
} from "lucide-react";
import {
  getYouTubeEmbedHost,
  getYouTubeSearchUrl,
  getYouTubeWatchUrl,
  parseYouTubeInput,
  type SongVideoConfig,
} from "@/lib/song-videos";
import { useVideo } from "@/lib/video-context";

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

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytApiPromise: Promise<YTNamespace> | null = null;

function loadYouTubeIframeApi(): Promise<YTNamespace> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("YouTube API requires a browser"));
  }
  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }
  if (ytApiPromise) {
    return ytApiPromise;
  }

  ytApiPromise = new Promise<YTNamespace>((resolve, reject) => {
    const previousCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previousCallback?.();
      if (window.YT?.Player) {
        resolve(window.YT);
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

function formatClock(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const total = Math.floor(seconds);
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

interface YouTubePracticePlayerProps {
  title: string;
  artistSlug?: string;
  songSlug?: string;
  video: SongVideoConfig | null;
  onVideoUpdated?: (video: SongVideoConfig | null) => void;
}

export default function YouTubePracticePlayer({
  title,
  artistSlug,
  songSlug,
  video,
  onVideoUpdated,
}: YouTubePracticePlayerProps) {
  const { isPlayerOpen, setIsPlayerOpen, embedMode } = useVideo();
  const isDev = process.env.NODE_ENV === "development";

  const [isMinimized, setIsMinimized] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [loopA, setLoopA] = useState<number | null>(null);
  const [loopB, setLoopB] = useState<number | null>(null);
  const [embedErrorCode, setEmbedErrorCode] = useState<number | null>(null);

  // Dev-mode link / replace form state
  const [showEditForm, setShowEditForm] = useState(false);
  const [urlInput, setUrlInput] = useState("");
  const [saveError, setSaveError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Draggable offset from default bottom-right anchor
  const [offset, setOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const offsetRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const dragStateRef = useRef<{
    startX: number;
    startY: number;
    originX: number;
    originY: number;
  } | null>(null);
  const cardRef = useRef<HTMLElement>(null);

  const playerMountRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const loopARef = useRef<number | null>(null);
  const loopBRef = useRef<number | null>(null);
  loopARef.current = loopA;
  loopBRef.current = loopB;

  const clampOffset = useCallback((candidate: { x: number; y: number }) => {
    if (typeof window === "undefined") return candidate;
    const rect = cardRef.current?.getBoundingClientRect();
    const cardWidth = rect?.width || (isMinimized ? 320 : 360);
    const cardHeight = rect?.height || (isMinimized ? 130 : 330);

    // Anchor is right: 24px, bottom: 24px; keep >= 12px margin from all edges
    const minX = Math.min(0, -(window.innerWidth - cardWidth - 36));
    const maxX = 12;
    const minY = Math.min(0, -(window.innerHeight - cardHeight - 36));
    const maxY = 12;

    return {
      x: Math.max(minX, Math.min(maxX, candidate.x)),
      y: Math.max(minY, Math.min(maxY, candidate.y)),
    };
  }, [isMinimized]);

  // Always start in the bottom-right corner when opened fresh
  useEffect(() => {
    if (isPlayerOpen) {
      setIsMinimized(false);
      const reset = { x: 0, y: 0 };
      offsetRef.current = reset;
      setOffset(reset);
      if (!video && isDev) {
        setShowEditForm(true);
      }
    } else {
      setShowEditForm(false);
      setSaveError(null);
    }
  }, [isPlayerOpen, video, isDev]);

  // Keep player inside viewport when toggling pill/expanded or resizing window
  useEffect(() => {
    if (!isPlayerOpen) return;
    const reclamp = () => {
      const clamped = clampOffset(offsetRef.current);
      if (clamped.x !== offsetRef.current.x || clamped.y !== offsetRef.current.y) {
        offsetRef.current = clamped;
        setOffset(clamped);
      }
    };
    const frameId = window.requestAnimationFrame(reclamp);
    window.addEventListener("resize", reclamp);
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("resize", reclamp);
    };
  }, [isPlayerOpen, isMinimized, showEditForm, clampOffset]);

  // Reset playback/loop state when video changes
  useEffect(() => {
    setIsPlaying(false);
    setIsReady(false);
    setCurrentTime(video?.startSeconds ?? 0);
    setDuration(0);
    setPlaybackRate(1);
    setLoopA(null);
    setLoopB(null);
    setEmbedErrorCode(null);
    if (video) {
      setUrlInput(getYouTubeWatchUrl(video));
    } else {
      setUrlInput("");
    }
  }, [video?.videoId, video?.startSeconds, embedMode]);

  // Mount / destroy YouTube IFrame Player
  useEffect(() => {
    if (!isPlayerOpen || !video?.videoId) {
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch {
          // Ignore destroy errors
        }
        playerRef.current = null;
      }
      return;
    }

    let cancelled = false;

    loadYouTubeIframeApi()
      .then((YT) => {
        if (cancelled || !playerMountRef.current) return;

        // Create a fresh child element so YT.Player replacing it with an iframe
        // never conflicts with React's VDOM reconciliation.
        playerMountRef.current.innerHTML = "";
        const targetDiv = document.createElement("div");
        targetDiv.className = "w-full h-full";
        playerMountRef.current.appendChild(targetDiv);

        const instance = new YT.Player(targetDiv, {
          host: getYouTubeEmbedHost(embedMode),
          videoId: video.videoId,
          width: "100%",
          height: "100%",
          playerVars: {
            autoplay: 1,
            playsinline: 1,
            rel: 0,
            modestbranding: 1,
            start: video.startSeconds ?? 0,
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
              const playing = event.data === YT.PlayerState.PLAYING;
              setIsPlaying(playing);
              const dur = event.target.getDuration();
              if (Number.isFinite(dur) && dur > 0) {
                setDuration(dur);
              }
              if (event.data === YT.PlayerState.ENDED && loopARef.current !== null) {
                event.target.seekTo(loopARef.current, true);
                event.target.playVideo();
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
          console.error("Failed to initialize YouTube player:", err);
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
  }, [isPlayerOpen, video?.videoId, video?.startSeconds, embedMode]);

  // Poll time & enforce A-B loop
  useEffect(() => {
    if (!isPlayerOpen || !isReady) return;

    const timer = window.setInterval(() => {
      const player = playerRef.current;
      if (!player) return;
      try {
        const now = player.getCurrentTime();
        const dur = player.getDuration();
        if (Number.isFinite(now)) {
          setCurrentTime(now);
          if (
            loopARef.current !== null &&
            loopBRef.current !== null &&
            now >= loopBRef.current
          ) {
            player.seekTo(loopARef.current, true);
          }
        }
        if (Number.isFinite(dur) && dur > 0) {
          setDuration(dur);
        }
      } catch {
        // Player may be transitioning
      }
    }, 250);

    return () => window.clearInterval(timer);
  }, [isPlayerOpen, isReady]);

  // Player actions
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

  const seekTo = useCallback(
    (seconds: number) => {
      const player = playerRef.current;
      if (!player || !isReady) return;
      player.seekTo(seconds, true);
      setCurrentTime(seconds);
    },
    [isReady],
  );

  const restart = useCallback(() => {
    const target = loopARef.current ?? video?.startSeconds ?? 0;
    seekTo(target);
  }, [seekTo, video?.startSeconds]);

  const applySpeed = useCallback(
    (nextRate: number) => {
      const player = playerRef.current;
      setPlaybackRate(nextRate);
      if (player && isReady) {
        player.setPlaybackRate(nextRate);
      }
    },
    [isReady],
  );

  const cycleSpeed = useCallback(() => {
    const idx = SPEED_OPTIONS.findIndex((r) => Math.abs(r - playbackRate) < 0.01);
    const next = SPEED_OPTIONS[(idx + 1) % SPEED_OPTIONS.length];
    applySpeed(next);
  }, [applySpeed, playbackRate]);

  const stepSpeed = useCallback(
    (direction: -1 | 1) => {
      const idx = SPEED_OPTIONS.findIndex((r) => Math.abs(r - playbackRate) < 0.01);
      const currentIdx = idx === -1 ? SPEED_OPTIONS.length - 1 : idx;
      const nextIdx = Math.max(
        0,
        Math.min(SPEED_OPTIONS.length - 1, currentIdx + direction),
      );
      applySpeed(SPEED_OPTIONS[nextIdx]);
    },
    [applySpeed, playbackRate],
  );

  const cycleLoop = useCallback(() => {
    const player = playerRef.current;
    if (!player || !isReady) return;
    const now = player.getCurrentTime();

    if (loopARef.current === null) {
      setLoopA(now);
      setLoopB(null);
    } else if (loopBRef.current === null) {
      if (now > loopARef.current + 0.5) {
        setLoopB(now);
        player.seekTo(loopARef.current, true);
      } else {
        setLoopA(now);
      }
    } else {
      setLoopA(null);
      setLoopB(null);
    }
  }, [isReady]);

  // Practice keyboard shortcuts (active only while player is open with a video)
  useEffect(() => {
    if (!isPlayerOpen || !video || showEditForm) return;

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
      // Never interfere with Ctrl/Alt/Meta shortcuts (e.g. song navigation)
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
        cycleLoop();
      } else if (e.key === "r" || e.key === "R") {
        e.preventDefault();
        restart();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    isPlayerOpen,
    video,
    showEditForm,
    togglePlayPause,
    seekBy,
    stepSpeed,
    cycleLoop,
    restart,
  ]);

  // Pointer drag handlers for moving the corner player
  const handleDragStart = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button")) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragStateRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      originX: offsetRef.current.x,
      originY: offsetRef.current.y,
    };
  };

  const handleDragMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current) return;
    const dx = e.clientX - dragStateRef.current.startX;
    const dy = e.clientY - dragStateRef.current.startY;
    const next = clampOffset({
      x: dragStateRef.current.originX + dx,
      y: dragStateRef.current.originY + dy,
    });
    offsetRef.current = next;
    setOffset(next);
  };

  const handleDragEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current) return;
    dragStateRef.current = null;
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture already released
    }
  };

  // Dev-only save / remove video handlers
  const handleSaveVideo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!artistSlug || !songSlug) return;

    const parsed = parseYouTubeInput(urlInput);
    if (!parsed) {
      setSaveError("Paste a valid YouTube URL or 11-character video ID.");
      return;
    }

    setIsSaving(true);
    setSaveError(null);
    try {
      const response = await fetch("/api/song-video", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          artistSlug,
          songSlug,
          url: urlInput.trim(),
        }),
      });
      const data = (await response.json()) as {
        video?: SongVideoConfig;
        error?: string;
      };
      if (!response.ok || !data.video) {
        throw new Error(data.error || "Unable to save YouTube video");
      }
      onVideoUpdated?.(data.video);
      setShowEditForm(false);
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : "Failed to save video");
    } finally {
      setIsSaving(false);
    }
  };

  const handleRemoveVideo = async () => {
    if (!artistSlug || !songSlug) return;
    setIsSaving(true);
    setSaveError(null);
    try {
      const response = await fetch(
        `/api/song-video?artistSlug=${encodeURIComponent(artistSlug)}&songSlug=${encodeURIComponent(songSlug)}`,
        { method: "DELETE" },
      );
      if (!response.ok) {
        throw new Error("Unable to remove video");
      }
      onVideoUpdated?.(null);
      setShowEditForm(true);
      setUrlInput("");
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : "Failed to remove video");
    } finally {
      setIsSaving(false);
    }
  };

  const isEmbedBlocked = embedErrorCode === 101 || embedErrorCode === 150;
  const loopLabel =
    loopA === null
      ? "A-B"
      : loopB === null
        ? `A ${formatClock(loopA)}`
        : `${formatClock(loopA)}-${formatClock(loopB)}`;

  return (
    <AnimatePresence>
      {isPlayerOpen && (
        <motion.aside
          ref={cardRef}
          key="youtube-practice-player"
          aria-label="YouTube practice player"
          initial={{ opacity: 0, scale: 0.94, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 16 }}
          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
          style={{
            right: `${24 - offset.x}px`,
            bottom: `${24 - offset.y}px`,
          }}
          className={`fixed z-40 rounded-2xl border bg-background/95 backdrop-blur-sm shadow-lg text-foreground transition-[width] duration-200 ${
            isMinimized ? "w-[320px]" : "w-[340px] sm:w-[360px]"
          }`}
        >
          {/* Top bar / drag handle */}
          <div
            onPointerDown={handleDragStart}
            onPointerMove={handleDragMove}
            onPointerUp={handleDragEnd}
            onPointerCancel={handleDragEnd}
            className="flex items-center justify-between gap-2 px-3 py-2 border-b cursor-grab active:cursor-grabbing select-none touch-none"
          >
            <div className="flex items-center gap-1.5 min-w-0">
              <GripHorizontal className="w-4 h-4 text-muted-foreground shrink-0" />
              <Youtube className="w-4 h-4 text-red-500 shrink-0" />
              <span className="text-xs font-medium truncate text-foreground">
                {title || "Practice Video"}
              </span>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {isDev && artistSlug && songSlug && video && (
                <button
                  type="button"
                  onClick={() => {
                    setShowEditForm((prev) => !prev);
                    setSaveError(null);
                  }}
                  className="p-1 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                  title="Change YouTube video"
                  aria-label="Change YouTube video"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
              )}
              {video && (
                <button
                  type="button"
                  onClick={() => setIsMinimized((prev) => !prev)}
                  className="p-1 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                  title={isMinimized ? "Show video" : "Minimize to audio pill"}
                  aria-label={
                    isMinimized ? "Show video" : "Minimize to audio pill"
                  }
                >
                  {isMinimized ? (
                    <Maximize2 className="w-3.5 h-3.5" />
                  ) : (
                    <Minimize2 className="w-3.5 h-3.5" />
                  )}
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsPlayerOpen(false)}
                className="p-1 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                title="Close player"
                aria-label="Close player"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Video container stays mounted when minimized so audio keeps playing */}
          {video && (
            <div
              className={`relative bg-black overflow-hidden transition-all duration-200 ${
                isMinimized
                  ? "h-0 opacity-0 pointer-events-none"
                  : "aspect-video w-full opacity-100"
              }`}
            >
              <div
                ref={playerMountRef}
                className={`w-full h-full ${isDragging ? "pointer-events-none" : ""}`}
              />

              {embedErrorCode !== null && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-background/95 p-4 text-center">
                  <AlertCircle className="w-5 h-5 text-amber-500" />
                  <p className="text-xs font-medium text-foreground">
                    {isEmbedBlocked
                      ? "This YouTube video blocks embedded playback."
                      : "Unable to load this YouTube video."}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <a
                      href={getYouTubeWatchUrl(video)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-primary text-primary-foreground text-xs font-medium hover:opacity-90 transition-opacity"
                    >
                      Open on YouTube
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    {isDev && artistSlug && songSlug && (
                      <button
                        type="button"
                        onClick={() => setShowEditForm(true)}
                        className="px-2.5 py-1 rounded-lg bg-muted text-foreground text-xs font-medium hover:bg-muted/80 transition-colors"
                      >
                        Replace video
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Practice controls bar */}
          {video && (
            <div className="px-3 py-2.5 space-y-2">
              <div className="flex items-center justify-between gap-1">
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={restart}
                    disabled={!isReady}
                    className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-40 transition-colors"
                    title="Restart (R)"
                    aria-label="Restart"
                  >
                    <SkipBack className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => seekBy(-SEEK_STEP_SECONDS)}
                    disabled={!isReady}
                    className="inline-flex items-center gap-0.5 px-1.5 py-1 rounded-lg text-xs font-mono text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-40 transition-colors"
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
                    className="p-2 rounded-xl bg-primary text-primary-foreground hover:opacity-90 disabled:opacity-40 transition-opacity"
                    title={isPlaying ? "Pause (Space)" : "Play (Space)"}
                    aria-label={isPlaying ? "Pause" : "Play"}
                  >
                    {isPlaying ? (
                      <Pause className="w-4 h-4" />
                    ) : (
                      <Play className="w-4 h-4 ml-0.5" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => seekBy(SEEK_STEP_SECONDS)}
                    disabled={!isReady}
                    className="inline-flex items-center gap-0.5 px-1.5 py-1 rounded-lg text-xs font-mono text-muted-foreground hover:text-foreground hover:bg-muted disabled:opacity-40 transition-colors"
                    title="Forward 5s (→)"
                    aria-label="Forward 5 seconds"
                  >
                    <span>5</span>
                    <RotateCw className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={cycleSpeed}
                    disabled={!isReady}
                    className={`px-2 py-1 rounded-lg text-xs font-mono font-medium transition-colors disabled:opacity-40 ${
                      playbackRate !== 1
                        ? "bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300"
                        : "bg-muted text-muted-foreground hover:text-foreground"
                    }`}
                    title="Playback speed ([ / ])"
                    aria-label="Cycle playback speed"
                  >
                    {playbackRate}x
                  </button>
                  <button
                    type="button"
                    onClick={cycleLoop}
                    disabled={!isReady}
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-mono font-medium transition-colors disabled:opacity-40 ${
                      loopA !== null
                        ? "bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300"
                        : "bg-muted text-muted-foreground hover:text-foreground"
                    }`}
                    title="Set A-B loop (L)"
                    aria-label="Toggle A-B loop"
                  >
                    <Repeat className="w-3 h-3" />
                    <span>{loopLabel}</span>
                  </button>
                </div>
              </div>

              {/* Scrubber */}
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-mono text-muted-foreground w-9 text-right tabular-nums">
                  {formatClock(currentTime)}
                </span>
                <div className="relative flex-1 flex items-center">
                  {duration > 0 && loopA !== null && loopB !== null && (
                    <div
                      className="absolute h-1.5 rounded-full bg-blue-500/40 pointer-events-none"
                      style={{
                        left: `${Math.min(100, (loopA / duration) * 100)}%`,
                        width: `${Math.max(0, ((loopB - loopA) / duration) * 100)}%`,
                      }}
                    />
                  )}
                  <input
                    type="range"
                    min={0}
                    max={duration > 0 ? duration : 100}
                    step={0.5}
                    value={Math.min(currentTime, duration > 0 ? duration : 100)}
                    disabled={!isReady || duration <= 0}
                    onChange={(e) => seekTo(Number(e.target.value))}
                    aria-label="Video progress"
                    className="w-full h-1.5 accent-primary cursor-pointer disabled:opacity-40"
                  />
                </div>
                <span className="text-[11px] font-mono text-muted-foreground w-9 tabular-nums">
                  {formatClock(duration)}
                </span>
              </div>
            </div>
          )}

          {/* No video linked message (production fallback) */}
          {!video && !isDev && (
            <div className="p-4 text-center space-y-2">
              <p className="text-xs text-muted-foreground">
                No YouTube video linked to this song yet.
              </p>
              <a
                href={getYouTubeSearchUrl(title)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-muted text-foreground text-xs font-medium hover:bg-muted/80 transition-colors"
              >
                Search on YouTube
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}

          {/* Dev-only link / replace form */}
          {isDev && showEditForm && artistSlug && songSlug && (
            <form
              onSubmit={(e) => void handleSaveVideo(e)}
              className="p-3 border-t space-y-2 bg-muted/30 rounded-b-2xl"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-foreground">
                  {video ? "Replace YouTube Video" : "Link YouTube Video"}
                </span>
                <a
                  href={getYouTubeSearchUrl(title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] text-blue-600 dark:text-blue-400 hover:underline"
                >
                  Search YouTube
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <input
                type="text"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="Paste YouTube URL or video ID..."
                className="w-full rounded-lg border bg-background px-2.5 py-1.5 text-xs focus:outline-none focus:ring-2 focus:ring-ring"
                disabled={isSaving}
              />
              {saveError && (
                <p className="text-[11px] text-destructive">{saveError}</p>
              )}
              <div className="flex items-center justify-between gap-2">
                {video ? (
                  <button
                    type="button"
                    onClick={() => void handleRemoveVideo()}
                    disabled={isSaving}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs text-destructive hover:bg-destructive/10 transition-colors disabled:opacity-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Remove
                  </button>
                ) : (
                  <span />
                )}
                <div className="flex items-center gap-1.5">
                  {video && (
                    <button
                      type="button"
                      onClick={() => setShowEditForm(false)}
                      className="px-2.5 py-1 rounded-lg text-xs text-muted-foreground hover:bg-muted transition-colors"
                    >
                      Cancel
                    </button>
                  )}
                  <button
                    type="submit"
                    disabled={isSaving || !urlInput.trim()}
                    className="px-3 py-1 rounded-lg bg-primary text-primary-foreground text-xs font-medium hover:opacity-90 disabled:opacity-50 transition-opacity"
                  >
                    {isSaving ? "Saving..." : "Save"}
                  </button>
                </div>
              </div>
            </form>
          )}
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
