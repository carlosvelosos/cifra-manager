"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import type { SongVideoConfig, YouTubeEmbedMode } from "@/lib/song-videos";

const EMBED_MODE_STORAGE_KEY = "youtubeEmbedMode";

interface VideoContextType {
  isPlayerOpen: boolean;
  setIsPlayerOpen: (open: boolean) => void;
  togglePlayer: () => void;
  embedMode: YouTubeEmbedMode;
  setEmbedMode: (mode: YouTubeEmbedMode) => void;
  currentSongVideo: SongVideoConfig | null;
  setCurrentSongVideo: (video: SongVideoConfig | null) => void;
}

const VideoContext = createContext<VideoContextType | undefined>(undefined);

export function VideoProvider({ children }: { children: ReactNode }) {
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);
  const [embedMode, setEmbedModeState] = useState<YouTubeEmbedMode>("account");
  const [currentSongVideo, setCurrentSongVideo] =
    useState<SongVideoConfig | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const saved = window.localStorage.getItem(EMBED_MODE_STORAGE_KEY);
    if (saved === "account" || saved === "privacy") {
      setEmbedModeState(saved);
    }
  }, []);

  const setEmbedMode = useCallback((mode: YouTubeEmbedMode) => {
    setEmbedModeState(mode);
    if (typeof window !== "undefined") {
      window.localStorage.setItem(EMBED_MODE_STORAGE_KEY, mode);
    }
  }, []);

  const togglePlayer = useCallback(() => {
    setIsPlayerOpen((prev) => !prev);
  }, []);

  return (
    <VideoContext.Provider
      value={{
        isPlayerOpen,
        setIsPlayerOpen,
        togglePlayer,
        embedMode,
        setEmbedMode,
        currentSongVideo,
        setCurrentSongVideo,
      }}
    >
      {children}
    </VideoContext.Provider>
  );
}

export function useVideo() {
  const context = useContext(VideoContext);
  if (context === undefined) {
    throw new Error("useVideo must be used within a VideoProvider");
  }
  return context;
}
