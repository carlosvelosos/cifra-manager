"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Play, Youtube } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useHighlightSettings } from "@/lib/highlight-context";
import { useChords } from "@/lib/chords-context";
import { useVideo } from "@/lib/video-context";
import { getSongVideo, type SongVideoConfig } from "@/lib/song-videos";
import type { CifraStructure, CifraPreferences } from "@/lib/types/cifra-types";
import { TraditionalRenderer } from "@/components/renderers/traditional-renderer";
import KeyboardNavigationIndicator from "@/components/keyboard-navigation-indicator";
import YouTubePracticePlayer from "@/components/youtube-practice-player";
import {
  getChordPositionsWithMissing,
  formatChordPositions,
} from "@/lib/chord-position-loader";
import { extractUniqueChords } from "@/lib/parsers/cifra-html-parser";

interface CifraDisplayProps {
  title: string;
  cifraData: CifraStructure;
  artistSlug?: string;
  songSlug?: string;
  columnCountOverride?: 1 | 2 | 3 | 4 | null;
  hideVideoPlayer?: boolean;
  headerMeta?: React.ReactNode;
}

export default function CifraDisplay({
  title,
  cifraData,
  artistSlug,
  songSlug,
  columnCountOverride = null,
  hideVideoPlayer = false,
  headerMeta,
}: CifraDisplayProps) {
  const pathname = usePathname();
  const routeParts = pathname.split("/").filter(Boolean);
  const effectiveArtistSlug =
    artistSlug ?? (routeParts[0] === "artists" ? routeParts[1] : undefined);
  const effectiveSongSlug =
    songSlug ?? (routeParts[0] === "artists" ? routeParts[2] : undefined);

  const {
    isPlayerOpen,
    setIsPlayerOpen,
    togglePlayer,
    setCurrentSongVideo,
  } = useVideo();

  const [songVideo, setSongVideo] = React.useState<SongVideoConfig | null>(() =>
    effectiveArtistSlug && effectiveSongSlug
      ? getSongVideo(effectiveArtistSlug, effectiveSongSlug)
      : null,
  );

  React.useEffect(() => {
    const initial =
      effectiveArtistSlug && effectiveSongSlug
        ? getSongVideo(effectiveArtistSlug, effectiveSongSlug)
        : null;
    setSongVideo(initial);
    setCurrentSongVideo(initial);
    setIsPlayerOpen(false);
  }, [
    effectiveArtistSlug,
    effectiveSongSlug,
    setCurrentSongVideo,
    setIsPlayerOpen,
  ]);

  // In development, load fresh video config from disk so edits via API or skill show immediately
  React.useEffect(() => {
    if (
      process.env.NODE_ENV !== "development" ||
      !effectiveArtistSlug ||
      !effectiveSongSlug
    ) {
      return;
    }

    let cancelled = false;
    fetch(
      `/api/song-video?artistSlug=${encodeURIComponent(effectiveArtistSlug)}&songSlug=${encodeURIComponent(effectiveSongSlug)}`,
      { cache: "no-store" },
    )
      .then((response) => (response.ok ? response.json() : null))
      .then((data: { video?: SongVideoConfig | null } | null) => {
        if (!cancelled && data && "video" in data) {
          const nextVideo = data.video ?? null;
          setSongVideo(nextVideo);
          setCurrentSongVideo(nextVideo);
        }
      })
      .catch((error) => console.error("Failed to load song video:", error));

    return () => {
      cancelled = true;
    };
  }, [effectiveArtistSlug, effectiveSongSlug, setCurrentSongVideo]);

  const [selectedColumnCount, setSelectedColumnCount] = React.useState<
    1 | 2 | 3 | 4 | null
  >(columnCountOverride);

  React.useEffect(() => {
    setSelectedColumnCount(columnCountOverride);
  }, [columnCountOverride]);

  React.useEffect(() => {
    const handleSongLayoutChange = (event: Event) => {
      const columnCount = (event as CustomEvent<1 | 2 | 3 | 4 | null>).detail;
      setSelectedColumnCount(columnCount);
    };

    window.addEventListener("song-layout-changed", handleSongLayoutChange);
    return () =>
      window.removeEventListener("song-layout-changed", handleSongLayoutChange);
  }, []);

  // Compatibility path for existing generated pages that do not yet pass
  // route metadata. New generated pages resolve this on the server.
  React.useEffect(() => {
    if (process.env.NODE_ENV !== "development" || artistSlug || songSlug) return;

    const parts = pathname.split("/").filter(Boolean);
    if (parts[0] !== "artists" || !parts[1] || !parts[2]) return;

    fetch(
      `/api/song-layout?artistSlug=${encodeURIComponent(parts[1])}&songSlug=${encodeURIComponent(parts[2])}`,
      { cache: "no-store" },
    )
      .then((response) => (response.ok ? response.json() : null))
      .then((data: { columnCount?: 1 | 2 | 3 | 4 | null } | null) => {
        if (data && "columnCount" in data) {
          setSelectedColumnCount(data.columnCount ?? null);
        }
      })
      .catch((error) => console.error("Failed to load song layout:", error));
  }, [artistSlug, pathname, songSlug]);

  // Get highlight settings from context
  const {
    tabHighlightEnabled,
    parteHighlightEnabled,
    bracketHighlightEnabled,
    tabHideEnabled,
    bracketHideEnabled,
    mounted,
  } = useHighlightSettings();

  const { setChordsContent, setChordsWithPositions, setMissingChords } =
    useChords();

  // Set chords content in context when component mounts or cifraData changes
  React.useEffect(() => {
    if (!cifraData) return;

    // Primary: use chord definitions from the --- Acordes --- section
    let chordNames = cifraData.chords.map((chord) => chord.name);

    // Fallback: extract unique chords from <b> tags in the raw HTML sections
    // (handles songs where the Acordes section was missing or empty)
    if (chordNames.length === 0) {
      const rawHtml = cifraData.sections
        .flatMap((s) => s.content)
        .map((b) => {
          if (b.type === "lyrics") {
            const block = b.data as {
              lines: Array<{ text: string; chords: Array<{ chord: string }> }>;
            };
            return block.lines
              .flatMap((l) => l.chords.map((c) => `<b>${c.chord}</b>`))
              .join(" ");
          }
          return "";
        })
        .join("\n");
      chordNames = extractUniqueChords(rawHtml);
      console.log(
        `🎸 Song Chords Debug - Fallback extraction found ${chordNames.length} chord(s):`,
        chordNames,
      );
    } else {
      console.log(
        `🎸 Song Chords Debug - Found ${chordNames.length} unique chord(s):`,
        chordNames,
      );
    }

    // Load chord positions from guitar.json, tracking which names are missing
    const { found: chordsWithPositions, missing: missingChordNames } =
      getChordPositionsWithMissing(chordNames);

    console.log(
      `🎸 Song Chords Debug - Loaded positions for ${chordsWithPositions.length} chord(s), ${missingChordNames.length} missing:`,
    );
    chordsWithPositions.forEach((chord) => {
      console.log(
        `  • ${chord.name}: ${chord.positions.length} position(s) found`,
      );
    });
    if (missingChordNames.length > 0) {
      console.warn(`  ⚠️ Not found in guitar.json:`, missingChordNames);
    }

    setChordsWithPositions(chordsWithPositions);
    setMissingChords(missingChordNames);

    const formattedChords = chordsWithPositions
      .map((chord) => formatChordPositions(chord))
      .join("\n\n");

    const missingBlock =
      missingChordNames.length > 0
        ? `\n\n──────────────────────\n⚠️ Missing from guitar.json:\n${missingChordNames.map((n) => `  ${n}`).join("\n")}`
        : "";

    setChordsContent(formattedChords + missingBlock);
  }, [cifraData, setChordsContent, setChordsWithPositions, setMissingChords]);

  const preferences: CifraPreferences = {
    displayMode: "traditional",
    showTablatura: mounted ? !tabHideEnabled : true,
    hideBracketSections: mounted ? bracketHideEnabled : false,
    showChordDiagrams: false,
    transposeKey: 0,
    fontSize: "medium",
    highlightChords: true,
    tabHighlightEnabled: mounted ? tabHighlightEnabled : true,
    parteHighlightEnabled: mounted ? parteHighlightEnabled : true,
    bracketHighlightEnabled: mounted ? bracketHighlightEnabled : true,
    autoScroll: false,
    autoScrollSpeed: 50,
  };

  // Derive chord names for the header from cifraData (mirrors useEffect logic)
  const allHeaderChordNames: string[] =
    cifraData.chords.length > 0
      ? cifraData.chords.map((c) => c.name)
      : extractUniqueChords(
          cifraData.sections
            .flatMap((s) => s.content)
            .map((b) => {
              if (b.type === "lyrics") {
                const block = b.data as {
                  lines: Array<{ chords: Array<{ chord: string }> }>;
                };
                return block.lines
                  .flatMap((l) => l.chords.map((c) => `<b>${c.chord}</b>`))
                  .join(" ");
              }
              return "";
            })
            .join("\n"),
        );

  // Split into found (blue) vs missing from guitar.json (amber)
  const { found: headerFound, missing: headerMissing } =
    getChordPositionsWithMissing(allHeaderChordNames);
  const headerFoundSet = new Set(headerFound.map((c) => c.name));
  // Map name → resolvedAlias for tooltip/styling on alias-resolved chords
  const headerAliasMap = new Map(
    headerFound
      .filter((c) => c.resolvedAlias)
      .map((c) => [c.name, c.resolvedAlias!]),
  );

  return (
    <div className="w-full p-0 min-h-screen flex flex-col">
      <Card className="flex flex-col overflow-hidden shadow-none border-none bg-transparent">
        <CardHeader>
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <CardTitle>{title}</CardTitle>
              {headerMeta && <div className="mt-1.5">{headerMeta}</div>}
            </div>
            {!hideVideoPlayer &&
              effectiveArtistSlug &&
              effectiveSongSlug &&
              (songVideo || process.env.NODE_ENV === "development") && (
                <button
                  type="button"
                  onClick={togglePlayer}
                  className={`inline-flex items-center gap-1.5 shrink-0 px-3 py-1.5 rounded-full border text-xs font-medium transition-colors ${
                    isPlayerOpen
                      ? "bg-primary text-primary-foreground border-primary"
                      : songVideo
                        ? "bg-background hover:bg-muted text-foreground"
                        : "bg-muted/50 hover:bg-muted text-muted-foreground"
                  }`}
                  title={
                    songVideo
                      ? isPlayerOpen
                        ? "Hide YouTube practice player"
                        : "Play along with YouTube"
                      : "Link a YouTube video for this song"
                  }
                >
                  {songVideo ? (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>{isPlayerOpen ? "Playing" : "Play along"}</span>
                    </>
                  ) : (
                    <>
                      <Youtube className="w-3.5 h-3.5" />
                      <span>Add video</span>
                    </>
                  )}
                </button>
              )}
          </div>
          {allHeaderChordNames.length > 0 && (
            <div className="flex flex-wrap gap-1 mt-1">
              {allHeaderChordNames.map((name) => {
                if (!headerFoundSet.has(name)) {
                  return (
                    <span
                      key={name}
                      className="inline-block px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 text-xs font-mono font-semibold"
                      title="Not found in guitar.json"
                    >
                      ⚠ {name}
                    </span>
                  );
                }
                const alias = headerAliasMap.get(name);
                return alias ? (
                  <span
                    key={name}
                    className="inline-block px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-xs font-mono font-semibold italic border border-blue-300 dark:border-blue-700"
                    title={`Alias of "${alias}"`}
                  >
                    {name}
                  </span>
                ) : (
                  <span
                    key={name}
                    className="inline-block px-2 py-0.5 rounded bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 text-xs font-mono font-semibold"
                  >
                    {name}
                  </span>
                );
              })}
            </div>
          )}
          {headerMissing.length > 0 && (
            <p className="text-xs text-amber-600 dark:text-amber-400 mt-1">
              {headerMissing.length} chord{headerMissing.length > 1 ? "s" : ""}{" "}
              missing from guitar.json
            </p>
          )}
        </CardHeader>
        <CardContent className="flex-grow flex flex-col overflow-auto">
          <TraditionalRenderer
            cifra={cifraData}
            preferences={preferences}
            columnCountOverride={selectedColumnCount}
          />
        </CardContent>
      </Card>
      {!hideVideoPlayer && <KeyboardNavigationIndicator />}
      {!hideVideoPlayer && effectiveArtistSlug && effectiveSongSlug && (
        <YouTubePracticePlayer
          title={title}
          artistSlug={effectiveArtistSlug}
          songSlug={effectiveSongSlug}
          video={songVideo}
          onVideoUpdated={(next) => {
            setSongVideo(next);
            setCurrentSongVideo(next);
          }}
        />
      )}
    </div>
  );
}
