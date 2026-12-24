"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Home,
  ArrowLeft,
  Folder,
  Code,
  Terminal,
  Music,
  AlertCircle,
  CheckCircle,
  Download,
  User,
  Search,
  Sparkles,
  Youtube,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function DocsPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => router.back()}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </Button>
          <h1 className="text-3xl font-bold">Documentation</h1>
        </div>{" "}
        {/* Main layout: sticky sidebar + content */}
        <div className="flex gap-8 items-start">
          {/* Sticky Section Navigation Sidebar */}
          <aside className="hidden lg:block w-56 flex-shrink-0 sticky top-6 self-start">
            <Card className="p-4">
              <h3 className="text-xs font-semibold mb-3 text-muted-foreground uppercase tracking-wide">
                On this page
              </h3>
              <nav className="space-y-0.5 text-sm">
                <a
                  href="#video-setlists"
                  className="flex items-center gap-2 py-1.5 px-2 rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                >
                  <Youtube className="w-3.5 h-3.5 flex-shrink-0 text-red-500" />
                  <span>Video Setlists</span>
                </a>
                <a
                  href="#add-song-skill"
                  className="flex items-center gap-2 py-1.5 px-2 rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                >
                  <Sparkles className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>Add Song Skill</span>
                </a>
                <a
                  href="#adding-songs"
                  className="flex items-center gap-2 py-1.5 px-2 rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                >
                  <Music className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>Adding New Songs</span>
                </a>
                <a
                  href="#automation-scripts"
                  className="flex items-center gap-2 py-1.5 px-2 rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                >
                  <Terminal className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>Automation Scripts</span>
                </a>
                <a
                  href="#project-structure"
                  className="flex items-center gap-2 py-1.5 px-2 rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                >
                  <Folder className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>Project Structure</span>
                </a>
                <a
                  href="#features"
                  className="flex items-center gap-2 py-1.5 px-2 rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                >
                  <CheckCircle className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>Features</span>
                </a>
                <a
                  href="#quick-commands"
                  className="flex items-center gap-2 py-1.5 px-2 rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                >
                  <Code className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>Quick Commands</span>
                </a>
                <a
                  href="#sidebar-routing-fix"
                  className="flex items-center gap-2 py-1.5 px-2 rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                >
                  <CheckCircle className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>Sidebar Routing Fix</span>
                </a>
                <a
                  href="#offline-library"
                  className="flex items-center gap-2 py-1.5 px-2 rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                >
                  <Music className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>Offline Library</span>
                </a>
                <a
                  href="#download-song-tool"
                  className="flex items-center gap-2 py-1.5 px-2 rounded-md hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                >
                  <Download className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>Download Song Tool</span>
                </a>
              </nav>
            </Card>
          </aside>
          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Quick Navigation */}
            <Card className="p-6 mb-8">
              <h2 className="text-xl font-semibold mb-4">Quick Navigation</h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <a
                  href="#video-setlists"
                  className="p-3 rounded-lg border hover:bg-muted transition-colors"
                >
                  <div className="flex items-center gap-2 font-medium">
                    <Youtube className="w-4 h-4 text-red-500" />
                    Video Setlists
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    Auto-switching chords for multi-song YouTube videos
                  </p>
                </a>
                <a
                  href="#add-song-skill"
                  className="p-3 rounded-lg border hover:bg-muted transition-colors"
                >
                  <div className="flex items-center gap-2 font-medium">
                    <Sparkles className="w-4 h-4" />
                    Add Song Skill
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    Import from Cifra Club, YouTube, Spotify, or text
                  </p>
                </a>
                <a
                  href="#adding-songs"
                  className="p-3 rounded-lg border hover:bg-muted transition-colors"
                >
                  <div className="flex items-center gap-2 font-medium">
                    <Music className="w-4 h-4" />
                    Adding New Songs
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    Automated song creation process
                  </p>
                </a>
                <a
                  href="#offline-library"
                  className="p-3 rounded-lg border hover:bg-muted transition-colors"
                >
                  <div className="flex items-center gap-2 font-medium">
                    <Music className="w-4 h-4" />
                    Offline Library
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    Save and manage playlists for offline use
                  </p>
                </a>
                <a
                  href="#download-song-tool"
                  className="p-3 rounded-lg border hover:bg-muted transition-colors"
                >
                  <div className="flex items-center gap-2 font-medium">
                    <Download className="w-4 h-4" />
                    Download Song Tool
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    Extract songs from CifraClub URLs
                  </p>
                </a>
                <a
                  href="#sidebar-routing-fix"
                  className="p-3 rounded-lg border hover:bg-muted transition-colors"
                >
                  <div className="flex items-center gap-2 font-medium">
                    <CheckCircle className="w-4 h-4" />
                    Sidebar Routing Fix
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    Deployment-ready sidebar solution
                  </p>
                </a>
                <a
                  href="#project-structure"
                  className="p-3 rounded-lg border hover:bg-muted transition-colors"
                >
                  <div className="flex items-center gap-2 font-medium">
                    <Folder className="w-4 h-4" />
                    Project Structure
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    Updated file organization & naming
                  </p>
                </a>
              </div>
            </Card>
            {/* Video Setlists */}
            <Card className="p-6 mb-8" id="video-setlists">
              <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                <Youtube className="w-6 h-6 text-red-500" />
                Video Setlists (Multi-Song Practice)
              </h2>

              <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 p-4 rounded-lg mb-6">
                <div className="flex items-start gap-2">
                  <Youtube className="w-5 h-5 text-red-600 dark:text-red-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-red-900 dark:text-red-100">
                      Synced Practice for Concerts, Sessions &amp; Medleys
                    </p>
                    <p className="text-red-800 dark:text-red-200 text-sm mt-1">
                      Open{" "}
                      <Link
                        href="/videos"
                        className="underline font-medium hover:opacity-80"
                      >
                        /videos
                      </Link>{" "}
                      to practice along with multi-song YouTube videos. One
                      continuous YouTube player stays mounted while chords,
                      lyrics, and the Chords Panel switch automatically at each
                      song&apos;s timestamp.
                    </p>
                  </div>
                </div>
              </div>

              {/* Practice Workspace Features */}
              <div className="mb-8">
                <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-sm">
                    1
                  </span>
                  Practice Workspace Features
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="border rounded-lg p-4">
                    <h4 className="font-semibold text-sm mb-2">
                      Collapsible Docked Side Panel
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      Houses the embedded 16:9 YouTube player, transport
                      controls (play/pause, ±5s, speed 0.5x–1x), and full
                      clickable tracklist. Collapsing the panel (<code>B</code>)
                      keeps the YouTube iframe mounted so audio continues
                      uninterrupted while giving full screen width to
                      multi-column cifras.
                    </p>
                  </div>
                  <div className="border rounded-lg p-4">
                    <h4 className="font-semibold text-sm mb-2">
                      Auto-Follow, Lead Time &amp; Next-Up Cue
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      Automatically switches the active cifra using configurable{" "}
                      <code>leadSeconds</code> (default <code>2s</code> early)
                      and displays a <strong>Next up</strong> countdown banner
                      within 10 seconds of a transition — including the upcoming
                      song&apos;s key/capo note and opening chords.
                    </p>
                  </div>
                  <div className="border rounded-lg p-4">
                    <h4 className="font-semibold text-sm mb-2">
                      Loop Current Song
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      Toggle <strong>Loop song</strong> (<code>L</code>) to
                      automatically repeat the current track from its{" "}
                      <code>startSeconds</code> to the next track&apos;s start
                      time—ideal for drilling one song inside a long concert or
                      pot-pourri.
                    </p>
                  </div>
                  <div className="border rounded-lg p-4">
                    <h4 className="font-semibold text-sm mb-2">
                      Medley &amp; Live-Version Support
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      Each track supports a <code>keyNote</code> badge (e.g.{" "}
                      <code>Capo 2</code> or <code>Video in G</code>), a
                      performance cue <code>note</code>, optional{" "}
                      <code>sections</code> filtering (e.g.{" "}
                      <code>Intro, Refrão</code> for shortened medleys), and
                      unlinked interlude segments for banter or songs not yet in
                      your library.
                    </p>
                  </div>
                </div>

                <div className="mt-4 border rounded-lg p-4 bg-muted/40">
                  <h4 className="font-medium text-sm mb-2">
                    Video Setlist Keyboard Shortcuts
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-muted-foreground">
                    <div>
                      <code className="px-1.5 py-0.5 rounded bg-background border">
                        Space
                      </code>{" "}
                      Play / Pause
                    </div>
                    <div>
                      <code className="px-1.5 py-0.5 rounded bg-background border">
                        ← / →
                      </code>{" "}
                      Seek ±5s
                    </div>
                    <div>
                      <code className="px-1.5 py-0.5 rounded bg-background border">
                        [ / ]
                      </code>{" "}
                      Speed down / up
                    </div>
                    <div>
                      <code className="px-1.5 py-0.5 rounded bg-background border">
                        L
                      </code>{" "}
                      Loop current song
                    </div>
                    <div>
                      <code className="px-1.5 py-0.5 rounded bg-background border">
                        N / P
                      </code>{" "}
                      Next / Prev track
                    </div>
                    <div>
                      <code className="px-1.5 py-0.5 rounded bg-background border">
                        F
                      </code>{" "}
                      Toggle Follow Video
                    </div>
                    <div>
                      <code className="px-1.5 py-0.5 rounded bg-background border">
                        B
                      </code>{" "}
                      Collapse / Expand panel
                    </div>
                  </div>
                </div>
              </div>

              {/* Authoring Workflow */}
              <div className="mb-8">
                <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-sm">
                    2
                  </span>
                  Authoring: AI Skill &amp; Dev UI Editor
                </h3>
                <div className="space-y-4">
                  <div className="border rounded-lg p-4">
                    <h4 className="font-semibold text-sm mb-2">
                      Option A — AI Agent Skill (<code>add-video-setlist</code>)
                    </h4>
                    <p className="text-xs text-muted-foreground mb-3">
                      Defined in{" "}
                      <code>.agents/skills/add-video-setlist/SKILL.md</code>.
                      Share a multi-song YouTube URL (and optional tracklist) in
                      chat to extract chapters, fuzzy-match songs against your
                      library, optionally import missing songs via{" "}
                      <code>add-song</code>, and save to{" "}
                      <code>config/video-setlists.json</code>.
                    </p>
                    <div className="bg-black text-green-400 p-3 rounded-lg font-mono text-xs space-y-1 overflow-x-auto">
                      <div>
                        node
                        .agents/skills/add-video-setlist/scripts/extract-chapters.mjs
                        &quot;&lt;youtube-url&gt;&quot;
                      </div>
                      <div>
                        node
                        .agents/skills/add-video-setlist/scripts/save-video-setlist.mjs
                        --file payload.json
                      </div>
                    </div>
                  </div>

                  <div className="border rounded-lg p-4">
                    <h4 className="font-semibold text-sm mb-2">
                      Option B — In-App Dev UI Editor
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      In development mode (<code>pnpm dev</code>), create new
                      setlists directly on{" "}
                      <Link href="/videos" className="underline">
                        /videos
                      </Link>{" "}
                      or click the <strong>Edit</strong> pencil icon inside the
                      docked side panel on any <code>/videos/[slug]</code> page.
                      You can stamp live timestamps with <strong>Now</strong>{" "}
                      while watching, paste YouTube description chapters, search
                      and link songs from your library, configure{" "}
                      <code>keyNote</code> / <code>note</code> /{" "}
                      <code>sections</code>, and save directly to{" "}
                      <code>config/video-setlists.json</code> via{" "}
                      <code>/api/video-setlists</code>.
                    </p>
                  </div>
                </div>
              </div>

              {/* Data Storage & Integrity */}
              <div>
                <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-sm">
                    3
                  </span>
                  Shared Song Data &amp; Integrity Check
                </h3>
                <p className="text-muted-foreground text-sm mb-3">
                  Every song&apos;s raw cifra is stored in a shared JSON module
                  at <code>data/songs/&lt;artist-slug&gt;/&lt;song-slug&gt;.json</code>{" "}
                  and reused by both individual song pages and video setlists
                  (configured in <code>config/video-setlists.json</code>). Verify
                  all video setlist references with:
                </p>
                <div className="bg-black text-green-400 p-4 rounded-lg font-mono text-xs overflow-x-auto">
                  pnpm run test:video-setlists-integrity
                </div>
              </div>
            </Card>
            {/* Add Song Skill */}
            <Card className="p-6 mb-8" id="add-song-skill">
              <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                <Sparkles className="w-6 h-6" />
                Add Song Skill (AI Agent &amp; CLI)
              </h2>
              <div className="bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800 p-4 rounded-lg mb-6">
                <div className="flex items-start gap-2">
                  <Sparkles className="w-5 h-5 text-purple-600 dark:text-purple-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-purple-900 dark:text-purple-100">
                      Workspace Skill: <code>add-song</code>
                    </p>
                    <p className="text-purple-800 dark:text-purple-200 text-sm mt-1">
                      Defined in <code>.agents/skills/add-song/SKILL.md</code>.
                      Adds new songs from a <strong>Cifra Club link</strong>,{" "}
                      <strong>YouTube link</strong>,{" "}
                      <strong>Spotify link</strong>, or plain{" "}
                      <strong>song name &amp; artist</strong> — including artist
                      alias resolution, genre classification, navigation data
                      regeneration, and integrity verification.
                    </p>
                  </div>
                </div>
              </div>

              {/* Supported Inputs */}
              <div className="mb-8">
                <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-sm">
                    1
                  </span>
                  Prompt the AI Agent
                </h3>
                <p className="text-muted-foreground mb-4">
                  Ask your agent in chat using any of the four supported input
                  formats. It automatically discovers and follows the{" "}
                  <code>add-song</code> skill:
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="border rounded-lg p-4">
                    <h4 className="font-semibold text-sm mb-2">
                      Cifra Club URL
                    </h4>
                    <p className="text-xs text-muted-foreground font-mono bg-muted p-2.5 rounded">
                      &quot;Add this song:
                      https://www.cifraclub.com.br/zeca-pagodinho/deixa-a-vida-me-levar/&quot;
                    </p>
                  </div>
                  <div className="border rounded-lg p-4">
                    <h4 className="font-semibold text-sm mb-2">YouTube URL</h4>
                    <p className="text-xs text-muted-foreground font-mono bg-muted p-2.5 rounded">
                      &quot;Add this song from YouTube:
                      https://youtu.be/dQw4w9WgXcQ&quot;
                    </p>
                  </div>
                  <div className="border rounded-lg p-4">
                    <h4 className="font-semibold text-sm mb-2">Spotify URL</h4>
                    <p className="text-xs text-muted-foreground font-mono bg-muted p-2.5 rounded">
                      &quot;Import this Spotify track:
                      https://open.spotify.com/track/...&quot;
                    </p>
                  </div>
                  <div className="border rounded-lg p-4">
                    <h4 className="font-semibold text-sm mb-2">
                      Song Name &amp; Artist
                    </h4>
                    <p className="text-xs text-muted-foreground font-mono bg-muted p-2.5 rounded">
                      &quot;Add Evidências by Chitãozinho e Xororó&quot;
                    </p>
                  </div>
                </div>
              </div>

              {/* CLI Usage */}
              <div className="mb-8">
                <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-sm">
                    2
                  </span>
                  Direct CLI Usage (Helper Scripts)
                </h3>
                <p className="text-muted-foreground mb-4">
                  You can also run the bundled Node.js scripts directly from the
                  repository root:
                </p>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-medium mb-1.5">
                      Resolve metadata from YouTube or Spotify:
                    </p>
                    <div className="bg-black text-green-400 p-3 rounded-lg font-mono text-xs overflow-x-auto">
                      node .agents/skills/add-song/scripts/resolve-metadata.mjs
                      &quot;&lt;youtube-or-spotify-url&gt;&quot;
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium mb-1.5">
                      Preview slug resolution, aliases, and genre status
                      (dry-run):
                    </p>
                    <div className="bg-black text-green-400 p-3 rounded-lg font-mono text-xs overflow-x-auto">
                      node .agents/skills/add-song/scripts/add-song.mjs --url
                      &quot;&lt;cifraclub-url&gt;&quot; --dry-run
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium mb-1.5">
                      Fetch chord sheet, create page(s), classify genre, and
                      regenerate navigation data:
                    </p>
                    <div className="bg-black text-green-400 p-3 rounded-lg font-mono text-xs overflow-x-auto">
                      node .agents/skills/add-song/scripts/add-song.mjs --url
                      &quot;&lt;cifraclub-url&gt;&quot; --genre sertanejo
                    </div>
                  </div>
                </div>

                <div className="mt-4 border rounded-lg p-4 bg-muted/40">
                  <h4 className="font-medium text-sm mb-2">
                    Supported Flags for <code>add-song.mjs</code>
                  </h4>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    <li>
                      <code>--url &lt;url&gt;</code> — Cifra Club song URL
                      (normalizes desktop/mobile hosts, query params, and
                      hashes)
                    </li>
                    <li>
                      <code>--artist-slug &lt;slug&gt;</code> — Override target
                      artist folder slug to avoid creating duplicate artists
                    </li>
                    <li>
                      <code>--artist-name &lt;name&gt;</code> /{" "}
                      <code>--song-name &lt;name&gt;</code> — Override display
                      names (useful for Portuguese accents)
                    </li>
                    <li>
                      <code>--genre &lt;id[,id...]&gt;</code> — Classify a new
                      artist in <code>config/genres.json</code> (
                      <code>samba-pagode</code>, <code>sertanejo</code>,{" "}
                      <code>pop-rock</code>, <code>forro</code>,{" "}
                      <code>axe</code>, <code>mpb</code>, <code>reggae</code>)
                    </li>
                    <li>
                      <code>--overwrite</code> — Replace an existing song page
                    </li>
                    <li>
                      <code>--dry-run</code> — Inspect alias resolution,
                      duplicates, and genre status without writing files
                    </li>
                  </ul>
                </div>
              </div>

              {/* Verification */}
              <div>
                <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-sm">
                    3
                  </span>
                  Verification Checks
                </h3>
                <p className="text-muted-foreground mb-3">
                  After adding songs, verify that pages, genres, and generated
                  navigation data are all in sync:
                </p>
                <div className="bg-black text-green-400 p-4 rounded-lg font-mono text-xs space-y-1 overflow-x-auto">
                  <div>pnpm run test:song-pages-integrity</div>
                  <div>pnpm run test:genres-integrity</div>
                  <div>pnpm run test:artist-song-listing</div>
                </div>
              </div>
            </Card>
            {/* Adding New Songs */}
            <Card className="p-6 mb-8" id="adding-songs">
              <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                <Music className="w-6 h-6" />
                Adding New Songs - Automated Method
              </h2>
              <div className="bg-green-50 border border-green-200 p-4 rounded-lg mb-6">
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-green-900">
                      ✨ Fully Automated with create-song-pages.js!
                    </p>
                    <p className="text-green-800 text-sm">
                      The create-song-pages.js script handles everything:
                      creates song pages, artist pages, and updates sidebar
                      navigation automatically.
                    </p>
                  </div>
                </div>
              </div>

              {/* Step 1: Add Song File - Two Methods */}
              <div className="mb-8">
                <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-sm">
                    1
                  </span>
                  Add Your Song File
                </h3>
                <div className="space-y-6">
                  {/* Method A: New Songs Directory (Recommended) */}
                  <div className="border-l-4 border-blue-500 pl-4">
                    <h4 className="font-medium text-blue-900 mb-2">
                      Method A: New Songs Directory (Recommended)
                    </h4>
                    <p className="text-muted-foreground mb-4">
                      Place your .txt file in the new-songs directory for
                      automatic processing:
                    </p>
                    <div className="bg-muted p-4 rounded-lg mb-3">
                      <code className="text-sm">
                        app/new-songs/Artist Name - Song Title.txt
                      </code>
                    </div>
                    <div className="bg-blue-50 border border-blue-200 p-3 rounded-lg">
                      <p className="text-sm text-blue-800">
                        <strong>Benefits:</strong> The script will automatically
                        create the artist directory, move the file to the
                        correct location, and clean up by moving processed files
                        to a &quot;processed&quot; subfolder.
                      </p>
                    </div>
                  </div>

                  {/* Method B: Direct Artist Directory */}
                  <div className="border-l-4 border-gray-400 pl-4">
                    <h4 className="font-medium text-gray-700 mb-2">
                      Method B: Direct Artist Directory
                    </h4>
                    <p className="text-muted-foreground mb-4">
                      Alternatively, place your .txt file directly in the
                      existing artist directory:
                    </p>
                    <div className="bg-muted p-4 rounded-lg">
                      <code className="text-sm">
                        app/artists/[artist-slug]/Artist Name - Song Title.txt
                      </code>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      <strong>Example:</strong>{" "}
                      <code>
                        app/artists/marilia-mendonca/Marília Mendonça - Nova
                        Música.txt
                      </code>
                    </p>
                  </div>
                </div>
              </div>
              {/* Step 2: Run Automation */}
              <div className="mb-8">
                <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-sm">
                    2
                  </span>
                  Run create-song-pages.js
                </h3>
                <p className="text-muted-foreground mb-4">
                  Execute the automation script - it includes built-in preview
                  functionality and will show you what will be created before
                  making changes:
                </p>
                <div className="bg-black text-green-400 p-4 rounded-lg font-mono text-sm mb-4">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4" />
                    <span>node scripts/create-song-pages.js</span>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="text-sm">
                    <strong>The create-song-pages.js script will:</strong>
                    <ul className="list-disc list-inside mt-2 space-y-1 text-muted-foreground">
                      <li>
                        🔍 Ask if you want to preview changes first (built-in
                        preview mode)
                      </li>
                      <li>
                        ✅ Process new songs from app/new-songs/ directory first
                      </li>
                      <li>
                        ✅ Create song page directories with Next.js page.tsx
                        files
                      </li>
                      <li>✅ Generate artist pages if they don&apos;t exist</li>
                      <li>
                        ✅ Move processed files to app/new-songs/processed/
                      </li>
                      <li>✅ Update sidebar navigation data automatically</li>
                      <li>
                        ⚠️ Skip existing directories and files (safe to run
                        multiple times)
                      </li>
                    </ul>
                  </div>
                  <div className="bg-green-50 border border-green-200 p-3 rounded-lg mt-4">
                    <p className="text-sm text-green-800">
                      <strong>Interactive & Safe:</strong> The script includes
                      built-in preview mode and asks for confirmation before
                      creating files. You don&apos;t need to run separate
                      preview commands.
                    </p>
                  </div>
                </div>
              </div>
              {/* Step 3: Verify Results */}
              <div>
                <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-sm">
                    3
                  </span>
                  Verify Results
                </h3>
                <p className="text-muted-foreground mb-4">
                  After running create-song-pages.js, your new songs will
                  automatically appear in the sidebar!
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm">
                      ✅ What Was Created:
                    </h4>
                    <ul className="list-disc list-inside space-y-1 text-xs text-muted-foreground">
                      <li>
                        Song directories: app/artists/[artist]/[song-slug]/
                      </li>
                      <li>
                        Song pages: page.tsx files with CifraDisplay components
                      </li>
                      <li>
                        Artist pages: if they didn&apos;t exist previously
                      </li>
                      <li>Updated navigation data in lib/artists-data.ts</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-medium text-sm">🔍 Next Steps:</h4>
                    <ul className="list-disc list-inside space-y-1 text-xs text-muted-foreground">
                      <li>Visit your new song pages in the browser</li>
                      <li>Verify the cifra content displays correctly</li>
                      <li>
                        Check the sidebar shows your new artists and songs
                      </li>
                      <li>
                        Test navigation between songs using the floating menu
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                    <div>
                      <p className="font-medium text-green-900">
                        Complete Automation!
                      </p>
                      <p className="text-green-800 text-sm">
                        The script handles file organization, page creation, and
                        navigation updates. Processed files are moved to
                        app/new-songs/processed/ for clean organization.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </Card>{" "}
            {/* Automation Scripts Section */}
            <Card className="p-6 mb-8" id="automation-scripts">
              <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                <Terminal className="w-6 h-6" />
                Available Automation Scripts
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="border rounded-lg p-4">
                  <h3 className="font-semibold mb-2 flex items-center gap-2">
                    <Code className="w-4 h-4" />
                    preview-song-pages.js
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Shows what will be created without making changes. Perfect
                    for testing and verification.
                  </p>
                  <div className="bg-black text-green-400 p-2 rounded text-xs font-mono">
                    node scripts/preview-song-pages.js
                  </div>
                </div>

                <div className="border rounded-lg p-4">
                  <h3 className="font-semibold mb-2 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    create-song-pages.js
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Processes app/new-songs/ directory, creates all missing
                    pages and updates sidebar navigation automatically.
                  </p>
                  <div className="bg-black text-green-400 p-2 rounded text-xs font-mono">
                    node scripts/create-song-pages.js
                  </div>
                </div>

                <div className="border rounded-lg p-4">
                  <h3 className="font-semibold mb-2 flex items-center gap-2">
                    <Folder className="w-4 h-4" />
                    generate-artists-data.js
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Regenerates static artists data for deployment-ready
                    sidebar.
                  </p>
                  <div className="bg-black text-green-400 p-2 rounded text-xs font-mono">
                    npm run generate-artists
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2">
                  Script Features:
                </h4>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>
                    • ✅ Creates song pages using only the song name (cleaner
                    URLs)
                  </li>
                  <li>
                    • ✅ Auto-generates artist pages if they don&apos;t exist
                  </li>
                  <li>
                    • ✅ Updates API mappings for proper display names in
                    sidebar
                  </li>
                  <li>
                    • ✅ Safe to run multiple times (skips existing files)
                  </li>
                  <li>
                    • ✅ Handles special characters and accents automatically
                  </li>
                  <li>
                    • ✅ Comprehensive logging shows what&apos;s created vs
                    skipped
                  </li>
                  <li>
                    • ✅ Generates deployment-ready static data for sidebar
                  </li>
                </ul>
              </div>
            </Card>
            {/* Project Structure */}
            <Card className="p-6 mb-8" id="project-structure">
              <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                <Folder className="w-6 h-6" />
                Project Structure & Available Pages
              </h2>

              <div className="space-y-6">
                {/* Core Application Pages */}
                <div>
                  <h3 className="font-medium mb-4 text-lg">
                    🏠 Core Application Pages
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Link
                      href="/"
                      className="border rounded-lg p-4 hover:bg-muted transition-colors cursor-pointer"
                    >
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <Home className="w-4 h-4" />
                        Home Page
                      </h4>
                      <p className="text-sm text-muted-foreground mb-2">
                        <code>/</code> - Main landing page with hero section and
                        floating search
                      </p>
                      <ul className="text-xs text-muted-foreground space-y-1">
                        <li>
                          • Interactive hero section with search activation
                        </li>
                        <li>• Artist & song search functionality</li>
                        <li>• Direct navigation to artist pages</li>
                        <li>• Responsive design with animations</li>
                      </ul>
                    </Link>

                    <div className="border rounded-lg p-4 bg-muted/50">
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <Folder className="w-4 h-4" />
                        Documentation
                      </h4>
                      <p className="text-sm text-muted-foreground mb-2">
                        <code>/docs</code> - Complete project documentation
                        (this page)
                      </p>
                      <ul className="text-xs text-muted-foreground space-y-1">
                        <li>• Step-by-step automation guides</li>
                        <li>• Technical implementation details</li>
                        <li>• Troubleshooting and best practices</li>
                        <li>• Quick reference commands</li>
                      </ul>
                    </div>

                    <Link
                      href="/videos"
                      className="border rounded-lg p-4 hover:bg-muted transition-colors cursor-pointer"
                    >
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <Youtube className="w-4 h-4 text-red-500" />
                        Video Setlists
                      </h4>
                      <p className="text-sm text-muted-foreground mb-2">
                        <code>/videos</code> &amp; <code>/videos/[slug]</code> -
                        Synced multi-song YouTube practice pages
                      </p>
                      <ul className="text-xs text-muted-foreground space-y-1">
                        <li>• Collapsible docked video player + tracklist</li>
                        <li>• Auto-switching chords &amp; lyrics by timestamp</li>
                        <li>• Loop current song &amp; next-up countdown cue</li>
                        <li>• Dev-mode live timestamp &amp; chapter editor</li>
                      </ul>
                    </Link>

                    <Link
                      href="/playlist"
                      className="border rounded-lg p-4 hover:bg-muted transition-colors cursor-pointer"
                    >
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <Music className="w-4 h-4" />
                        Playlist Explorer
                      </h4>
                      <p className="text-sm text-muted-foreground mb-2">
                        <code>/playlist</code> - Spotify playlist manager and
                        offline library
                      </p>
                      <ul className="text-xs text-muted-foreground space-y-1">
                        <li>• Load and explore Spotify playlists</li>
                        <li>• Save playlists for offline access</li>
                        <li>• Export/import playlist collections</li>
                        <li>• Search and filter saved playlists</li>
                      </ul>
                    </Link>

                    <Link
                      href="/playlist-minimal"
                      className="border rounded-lg p-4 hover:bg-muted transition-colors cursor-pointer"
                    >
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <Search className="w-4 h-4" />
                        Minimal Playlist Viewer
                      </h4>
                      <p className="text-sm text-muted-foreground mb-2">
                        <code>/playlist-minimal</code> - Simple playlist viewer
                        with sortable song list
                      </p>
                      <ul className="text-xs text-muted-foreground space-y-1">
                        <li>• Load playlists by URL or ID</li>
                        <li>• Upload offline playlist files (JSON)</li>
                        <li>• Display songs as &quot;artist - song&quot;</li>
                        <li>• Sortable song list (A-Z, Z-A, original)</li>
                        <li>• Clean, minimalist gray gradient interface</li>
                      </ul>
                    </Link>

                    <Link
                      href="/support"
                      className="border rounded-lg p-4 hover:bg-muted transition-colors cursor-pointer"
                    >
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <User className="w-4 h-4" />
                        Support Center
                      </h4>
                      <p className="text-sm text-muted-foreground mb-2">
                        <code>/support</code> - Help center and contact
                        information
                      </p>
                      <ul className="text-xs text-muted-foreground space-y-1">
                        <li>• FAQ and common issues</li>
                        <li>• Contact and feedback forms</li>
                        <li>• Feature request submission</li>
                        <li>• Community links and resources</li>
                      </ul>
                    </Link>
                  </div>
                </div>

                {/* Playground Tools */}
                <div>
                  <h3 className="font-medium mb-4 text-lg">
                    🛠️ Playground & Development Tools
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Link
                      href="/playground/download-song"
                      className="border rounded-lg p-4 hover:bg-muted transition-colors cursor-pointer"
                    >
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <Download className="w-4 h-4" />
                        Download Song Tool
                      </h4>
                      <p className="text-sm text-muted-foreground mb-2">
                        <code>/playground/download-song</code> - Extract songs
                        from CifraClub URLs
                      </p>
                      <ul className="text-xs text-muted-foreground space-y-1">
                        <li>• Automatic artist and song name extraction</li>
                        <li>• Musical key detection and parsing</li>
                        <li>• Complete cifra content extraction</li>
                        <li>• Download as formatted .txt files</li>
                      </ul>
                    </Link>

                    <Link
                      href="/playground/fetch-html"
                      className="border rounded-lg p-4 hover:bg-muted transition-colors cursor-pointer"
                    >
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <Code className="w-4 h-4" />
                        HTML Fetch Tool
                      </h4>
                      <p className="text-sm text-muted-foreground mb-2">
                        <code>/playground/fetch-html</code> - Advanced HTML
                        content extraction
                      </p>
                      <ul className="text-xs text-muted-foreground space-y-1">
                        <li>• Parse and display web page content</li>
                        <li>• Extract chord diagrams and lyrics</li>
                        <li>• Multiple viewing modes (preview, formatted)</li>
                        <li>• Content filtering and extraction tools</li>
                      </ul>
                    </Link>
                  </div>
                </div>

                {/* Testing Pages */}
                <div>
                  <h3 className="font-medium mb-4 text-lg">
                    🧪 Testing & Development Pages
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Link
                      href="/test"
                      className="border rounded-lg p-4 hover:bg-muted transition-colors cursor-pointer"
                    >
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <AlertCircle className="w-4 h-4" />
                        Search Test Page
                      </h4>
                      <p className="text-sm text-muted-foreground mb-2">
                        <code>/test</code> - Comprehensive search functionality
                        testing
                      </p>
                      <ul className="text-xs text-muted-foreground space-y-1">
                        <li>• Artist search with multiple results</li>
                        <li>• HTML content fetching tests</li>
                        <li>• Google Custom Search integration</li>
                        <li>• API response testing and debugging</li>
                      </ul>
                    </Link>

                    <Link
                      href="/test-floating-menu"
                      className="border rounded-lg p-4 hover:bg-muted transition-colors cursor-pointer"
                    >
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <Music className="w-4 h-4" />
                        Floating Menu Test
                      </h4>
                      <p className="text-sm text-muted-foreground mb-2">
                        <code>/test-floating-menu</code> - Floating menu
                        component testing
                      </p>
                      <ul className="text-xs text-muted-foreground space-y-1">
                        <li>• Navigation functionality testing</li>
                        <li>• Auto-advance timer testing</li>
                        <li>• Settings and preferences validation</li>
                        <li>• Cross-page navigation testing</li>
                      </ul>
                    </Link>

                    <Link
                      href="/test-filter-menu"
                      className="border rounded-lg p-4 hover:bg-muted transition-colors cursor-pointer"
                    >
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <Search className="w-4 h-4" />
                        Filter Menu Test
                      </h4>
                      <p className="text-sm text-muted-foreground mb-2">
                        <code>/test-filter-menu</code> - Search filter testing
                        interface
                      </p>
                      <ul className="text-xs text-muted-foreground space-y-1">
                        <li>• Filter menu component validation</li>
                        <li>• Search parameter testing</li>
                        <li>• UI component interaction testing</li>
                        <li>• Filter state management testing</li>
                      </ul>
                    </Link>
                  </div>
                </div>

                {/* Artist & Song Pages */}
                <div>
                  <h3 className="font-medium mb-4 text-lg">
                    🎵 Artist & Song Pages (Auto-Generated)
                  </h3>
                  <div className="space-y-4">
                    <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                      <h4 className="font-medium text-blue-900 mb-2">
                        Dynamic Artist Pages
                      </h4>
                      <p className="text-sm text-blue-800 mb-3">
                        Pattern: <code>/artists/[artist-slug]</code> -
                        Auto-generated listing pages for each artist
                      </p>
                      <ul className="text-xs text-blue-700 space-y-1">
                        <li>• Displays all songs for the specific artist</li>
                        <li>
                          • Search and filter functionality within artist songs
                        </li>
                        <li>• Responsive grid layout with song cards</li>
                        <li>• Direct links to individual song pages</li>
                        <li>• Back navigation and floating menu integration</li>
                      </ul>
                    </div>

                    <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
                      <h4 className="font-medium text-green-900 mb-2">
                        Individual Song Pages
                      </h4>
                      <p className="text-sm text-green-800 mb-3">
                        Pattern: <code>/artists/[artist-slug]/[song-slug]</code>{" "}
                        - Complete cifra display with chords and lyrics
                      </p>
                      <ul className="text-xs text-green-700 space-y-1">
                        <li>• Full cifra content with chords and lyrics</li>
                        <li>
                          • Advanced tab notation highlighting and detection
                        </li>
                        <li>• Interactive chord diagrams and sections</li>
                        <li>• Previous/Next song navigation</li>
                        <li>• Floating menu with timer and quick navigation</li>
                        <li>
                          • Hide/show functionality for different content
                          sections
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* API Endpoints */}
                <div>
                  <h3 className="font-medium mb-4 text-lg">🔌 API Endpoints</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="border rounded-lg p-4">
                      <h4 className="font-semibold mb-2">/api/artists</h4>
                      <p className="text-sm text-muted-foreground mb-2">
                        Returns static artists data for sidebar navigation
                      </p>
                      <ul className="text-xs text-muted-foreground space-y-1">
                        <li>• Lists all available artists and their songs</li>
                        <li>
                          • Deployment-ready static data (no filesystem reads)
                        </li>
                        <li>• TypeScript interfaces for type safety</li>
                      </ul>
                    </div>

                    <div className="border rounded-lg p-4">
                      <h4 className="font-semibold mb-2">/api/search</h4>
                      <p className="text-sm text-muted-foreground mb-2">
                        Advanced search with Google Custom Search integration
                      </p>
                      <ul className="text-xs text-muted-foreground space-y-1">
                        <li>• Artist and song search functionality</li>
                        <li>• Prioritized results for artist/song pages</li>
                        <li>• Fallback mechanisms for robust search</li>
                      </ul>
                    </div>

                    <div className="border rounded-lg p-4">
                      <h4 className="font-semibold mb-2">/api/fetch-html</h4>
                      <p className="text-sm text-muted-foreground mb-2">
                        Fetch and parse external web content (CifraClub, etc.)
                      </p>
                      <ul className="text-xs text-muted-foreground space-y-1">
                        <li>• Extract song data from web pages</li>
                        <li>• Parse popular songs and trending content</li>
                        <li>• Content filtering and cleaning</li>
                      </ul>
                    </div>

                    <div className="border rounded-lg p-4">
                      <h4 className="font-semibold mb-2">/api/songs</h4>
                      <p className="text-sm text-muted-foreground mb-2">
                        Song data management and retrieval
                      </p>
                      <ul className="text-xs text-muted-foreground space-y-1">
                        <li>• Individual song content access</li>
                        <li>• Metadata and song information</li>
                        <li>• Integration with artist pages</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Directory Structure */}
                <div>
                  <h3 className="font-medium mb-4 text-lg">
                    📁 File System Structure
                  </h3>
                  <pre className="bg-muted p-4 rounded-lg text-sm overflow-x-auto">
                    {`app/
├── api/                             # 🔌 Backend API endpoints
│   ├── artists/
│   │   └── route.ts                 # Artists data API
│   ├── create-pages/
│   │   └── route.ts                 # Song page creation
│   ├── fetch-html/
│   │   └── route.ts                 # Content extraction
│   ├── process-urls/
│   │   └── route.ts                 # URL batch processing
│   ├── search/
│   │   └── route.ts                 # Search functionality
│   └── songs/
│       ├── [artist]/
│       │   └── route.ts             # Songs for a specific artist
│       └── global/
│           └── route.ts             # All songs across artists
├── artists/                         # 🎤 Auto-generated artist & song pages
│   └── [artist-slug]/
│       ├── [song-slug]/
│       │   └── page.tsx             # Individual song page
│       └── page.tsx                 # Artist listing page
├── chords/
│   └── page.tsx                     # 🎸 Chord dictionary
├── create-from-urls/
│   └── page.tsx                     # 🔗 Create songs from URLs
├── docs/
│   └── page.tsx                     # 📖 Complete documentation
├── keyboard-shortcuts/
│   └── page.tsx                     # ⌨️  Keyboard shortcuts reference
├── new-songs/
│   └── processed/                   # ✅ Processed song .txt files
├── playground/
│   ├── download-song/
│   │   └── page.tsx                 # ⬇️ CifraClub song extractor
│   └── fetch-html/
│       └── page.tsx                 # 🌐 HTML content parser
├── playlist/
│   └── page.tsx                     # 🎵 Spotify playlist manager
├── playlist-artists/
│   └── page.tsx                     # 🎤 Playlist artists browser
├── playlist-minimal/
│   └── page.tsx                     # 🎶 Minimal playlist viewer
├── support/
│   └── page.tsx                     # 💬 Support and help center
├── test/
│   └── page.tsx                     # 🧪 Search functionality testing
├── test-filter-menu/
│   └── page.tsx                     # 🔍 Filter menu testing
├── test-floating-menu/
│   └── page.tsx                     # 🎛️ Floating menu testing
├── AppShell.tsx                     # App shell with sidebar
├── favicon.ico                      # App favicon
├── globals.css                      # Global styles
├── layout.tsx                       # Root layout & AppShell
├── metadata.ts                      # Site-wide metadata
└── page.tsx                         # 🏠 Home page with hero and search`}
                  </pre>
                </div>

                {/* Per-entry documentation */}
                <div className="space-y-4">
                  <h3 className="font-medium mb-2 text-lg">
                    📂 Directory & File Reference
                  </h3>

                  {/* api/ */}
                  <div className="border rounded-lg overflow-hidden">
                    <div className="flex items-center gap-2 px-4 py-2 bg-muted font-mono text-sm font-semibold">
                      <Folder className="w-4 h-4 text-blue-500 flex-shrink-0" />
                      api/
                    </div>
                    <div className="px-4 py-3 text-sm text-muted-foreground space-y-1">
                      <p>
                        Backend Next.js API route handlers. Each sub-folder maps
                        to an HTTP endpoint under <code>/api/*</code>.
                      </p>
                      <ul className="mt-2 space-y-1 list-none">
                        <li>
                          <code className="text-xs bg-muted px-1 rounded">
                            artists/
                          </code>{" "}
                          — Returns the full static list of artists and their
                          songs for the sidebar.
                        </li>
                        <li>
                          <code className="text-xs bg-muted px-1 rounded">
                            create-pages/
                          </code>{" "}
                          — Triggers song-page scaffolding from the browser
                          (used by the create-from-urls tool).
                        </li>
                        <li>
                          <code className="text-xs bg-muted px-1 rounded">
                            fetch-html/
                          </code>{" "}
                          — Proxies and parses external HTML (CifraClub, etc.)
                          to extract cifra content.
                        </li>
                        <li>
                          <code className="text-xs bg-muted px-1 rounded">
                            process-urls/
                          </code>{" "}
                          — Accepts a batch of CifraClub URLs and processes them
                          into song files.
                        </li>
                        <li>
                          <code className="text-xs bg-muted px-1 rounded">
                            search/
                          </code>{" "}
                          — Artist and song search backed by Google Custom
                          Search with fallback logic.
                        </li>
                        <li>
                          <code className="text-xs bg-muted px-1 rounded">
                            songs/global/
                          </code>{" "}
                          — Returns all songs across every artist.
                        </li>
                        <li>
                          <code className="text-xs bg-muted px-1 rounded">
                            songs/[artist]/
                          </code>{" "}
                          — Returns songs scoped to a specific artist slug.
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* artists/ */}
                  <div className="border rounded-lg overflow-hidden">
                    <div className="flex items-center gap-2 px-4 py-2 bg-muted font-mono text-sm font-semibold">
                      <Folder className="w-4 h-4 text-blue-500 flex-shrink-0" />
                      artists/
                    </div>
                    <div className="px-4 py-3 text-sm text-muted-foreground space-y-1">
                      <p>
                        Auto-generated Next.js dynamic routes for every artist
                        and their songs. Folders are created by{" "}
                        <code>scripts/create-song-pages.js</code> and should not
                        be edited manually.
                      </p>
                      <ul className="mt-2 space-y-1 list-none">
                        <li>
                          <code className="text-xs bg-muted px-1 rounded">
                            [artist-slug]/page.tsx
                          </code>{" "}
                          — Listing page showing all songs for that artist with
                          search and filter.
                        </li>
                        <li>
                          <code className="text-xs bg-muted px-1 rounded">
                            [artist-slug]/[song-slug]/page.tsx
                          </code>{" "}
                          — Full cifra display with chords, lyrics, chord
                          diagrams, and floating navigation menu.
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* chords/ */}
                  <div className="border rounded-lg overflow-hidden">
                    <div className="flex items-center gap-2 px-4 py-2 bg-muted font-mono text-sm font-semibold">
                      <Folder className="w-4 h-4 text-blue-500 flex-shrink-0" />
                      chords/
                    </div>
                    <div className="px-4 py-3 text-sm text-muted-foreground">
                      <p>
                        Interactive chord dictionary page. Displays chord
                        diagrams for all supported chords, grouped by root note
                        and type. Accessible at <code>/chords</code>.
                      </p>
                    </div>
                  </div>

                  {/* create-from-urls/ */}
                  <div className="border rounded-lg overflow-hidden">
                    <div className="flex items-center gap-2 px-4 py-2 bg-muted font-mono text-sm font-semibold">
                      <Folder className="w-4 h-4 text-blue-500 flex-shrink-0" />
                      create-from-urls/
                    </div>
                    <div className="px-4 py-3 text-sm text-muted-foreground">
                      <p>
                        UI tool for bulk-creating song pages directly from
                        CifraClub URLs. Paste one or more URLs, preview the
                        parsed data, and trigger the{" "}
                        <code>/api/process-urls</code> and{" "}
                        <code>/api/create-pages</code> endpoints to scaffold the
                        pages automatically. Accessible at{" "}
                        <code>/create-from-urls</code>.
                      </p>
                    </div>
                  </div>

                  {/* docs/ */}
                  <div className="border rounded-lg overflow-hidden">
                    <div className="flex items-center gap-2 px-4 py-2 bg-muted font-mono text-sm font-semibold">
                      <Folder className="w-4 h-4 text-blue-500 flex-shrink-0" />
                      docs/
                    </div>
                    <div className="px-4 py-3 text-sm text-muted-foreground">
                      <p>
                        This documentation page. Contains the full project
                        reference including setup guides, available pages,
                        automation scripts, and naming conventions. Accessible
                        at <code>/docs</code>.
                      </p>
                    </div>
                  </div>

                  {/* keyboard-shortcuts/ */}
                  <div className="border rounded-lg overflow-hidden">
                    <div className="flex items-center gap-2 px-4 py-2 bg-muted font-mono text-sm font-semibold">
                      <Folder className="w-4 h-4 text-blue-500 flex-shrink-0" />
                      keyboard-shortcuts/
                    </div>
                    <div className="px-4 py-3 text-sm text-muted-foreground">
                      <p>
                        Reference page listing all keyboard shortcuts available
                        in the app — navigation, floating menu controls, and
                        cifra display actions. Accessible at{" "}
                        <code>/keyboard-shortcuts</code>.
                      </p>
                    </div>
                  </div>

                  {/* new-songs/ */}
                  <div className="border rounded-lg overflow-hidden">
                    <div className="flex items-center gap-2 px-4 py-2 bg-muted font-mono text-sm font-semibold">
                      <Folder className="w-4 h-4 text-blue-500 flex-shrink-0" />
                      new-songs/
                    </div>
                    <div className="px-4 py-3 text-sm text-muted-foreground space-y-1">
                      <p>
                        Drop zone for new <code>.txt</code> song files before
                        they are processed by the automation script.
                      </p>
                      <ul className="mt-2 space-y-1 list-none">
                        <li>
                          <code className="text-xs bg-muted px-1 rounded">
                            processed/
                          </code>{" "}
                          — Files are moved here automatically by{" "}
                          <code>create-song-pages.js</code> after successful
                          page creation, keeping the root folder clean.
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* playground/ */}
                  <div className="border rounded-lg overflow-hidden">
                    <div className="flex items-center gap-2 px-4 py-2 bg-muted font-mono text-sm font-semibold">
                      <Folder className="w-4 h-4 text-blue-500 flex-shrink-0" />
                      playground/
                    </div>
                    <div className="px-4 py-3 text-sm text-muted-foreground space-y-1">
                      <p>
                        Developer tooling pages that are not part of the main
                        app flow.
                      </p>
                      <ul className="mt-2 space-y-1 list-none">
                        <li>
                          <code className="text-xs bg-muted px-1 rounded">
                            download-song/
                          </code>{" "}
                          — Extract and download a song as a formatted{" "}
                          <code>.txt</code> file from a CifraClub URL.
                          Accessible at <code>/playground/download-song</code>.
                        </li>
                        <li>
                          <code className="text-xs bg-muted px-1 rounded">
                            fetch-html/
                          </code>{" "}
                          — Fetch and inspect raw or parsed HTML from any URL,
                          useful for debugging extraction logic. Accessible at{" "}
                          <code>/playground/fetch-html</code>.
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* playlist/ */}
                  <div className="border rounded-lg overflow-hidden">
                    <div className="flex items-center gap-2 px-4 py-2 bg-muted font-mono text-sm font-semibold">
                      <Folder className="w-4 h-4 text-blue-500 flex-shrink-0" />
                      playlist/
                    </div>
                    <div className="px-4 py-3 text-sm text-muted-foreground">
                      <p>
                        Spotify playlist manager. Load any playlist by URL, save
                        it to the offline library stored in{" "}
                        <code>localStorage</code>, and export/import the library
                        as JSON. Accessible at <code>/playlist</code>.
                      </p>
                    </div>
                  </div>

                  {/* playlist-artists/ */}
                  <div className="border rounded-lg overflow-hidden">
                    <div className="flex items-center gap-2 px-4 py-2 bg-muted font-mono text-sm font-semibold">
                      <Folder className="w-4 h-4 text-blue-500 flex-shrink-0" />
                      playlist-artists/
                    </div>
                    <div className="px-4 py-3 text-sm text-muted-foreground">
                      <p>
                        Browse and filter the artists present in a loaded
                        Spotify playlist. Accessible at{" "}
                        <code>/playlist-artists</code>.
                      </p>
                    </div>
                  </div>

                  {/* playlist-minimal/ */}
                  <div className="border rounded-lg overflow-hidden">
                    <div className="flex items-center gap-2 px-4 py-2 bg-muted font-mono text-sm font-semibold">
                      <Folder className="w-4 h-4 text-blue-500 flex-shrink-0" />
                      playlist-minimal/
                    </div>
                    <div className="px-4 py-3 text-sm text-muted-foreground">
                      <p>
                        Lightweight playlist viewer — load by URL or upload an
                        offline JSON file and browse a sortable song list.
                        Minimal gray-gradient UI with no extra chrome.
                        Accessible at <code>/playlist-minimal</code>.
                      </p>
                    </div>
                  </div>

                  {/* support/ */}
                  <div className="border rounded-lg overflow-hidden">
                    <div className="flex items-center gap-2 px-4 py-2 bg-muted font-mono text-sm font-semibold">
                      <Folder className="w-4 h-4 text-blue-500 flex-shrink-0" />
                      support/
                    </div>
                    <div className="px-4 py-3 text-sm text-muted-foreground">
                      <p>
                        Help center and contact page. Contains FAQs, common
                        troubleshooting steps, feature request links, and
                        community resources. Accessible at <code>/support</code>
                        .
                      </p>
                    </div>
                  </div>

                  {/* test/ */}
                  <div className="border rounded-lg overflow-hidden">
                    <div className="flex items-center gap-2 px-4 py-2 bg-muted font-mono text-sm font-semibold">
                      <Folder className="w-4 h-4 text-blue-500 flex-shrink-0" />
                      test/
                    </div>
                    <div className="px-4 py-3 text-sm text-muted-foreground">
                      <p>
                        Integration test page for search functionality —
                        exercises artist search, HTML fetching, Google Custom
                        Search, and API response debugging. Accessible at{" "}
                        <code>/test</code>.
                      </p>
                    </div>
                  </div>

                  {/* test-filter-menu/ */}
                  <div className="border rounded-lg overflow-hidden">
                    <div className="flex items-center gap-2 px-4 py-2 bg-muted font-mono text-sm font-semibold">
                      <Folder className="w-4 h-4 text-blue-500 flex-shrink-0" />
                      test-filter-menu/
                    </div>
                    <div className="px-4 py-3 text-sm text-muted-foreground">
                      <p>
                        Sandbox for the filter-menu component — tests search
                        parameters, filter state management, and UI interaction
                        behaviour. Accessible at <code>/test-filter-menu</code>.
                      </p>
                    </div>
                  </div>

                  {/* test-floating-menu/ */}
                  <div className="border rounded-lg overflow-hidden">
                    <div className="flex items-center gap-2 px-4 py-2 bg-muted font-mono text-sm font-semibold">
                      <Folder className="w-4 h-4 text-blue-500 flex-shrink-0" />
                      test-floating-menu/
                    </div>
                    <div className="px-4 py-3 text-sm text-muted-foreground">
                      <p>
                        Sandbox for the floating-menu component — tests
                        navigation, auto-advance timer, settings persistence,
                        and cross-page navigation. Accessible at{" "}
                        <code>/test-floating-menu</code>.
                      </p>
                    </div>
                  </div>

                  {/* Root files */}
                  <div className="border rounded-lg overflow-hidden">
                    <div className="flex items-center gap-2 px-4 py-2 bg-muted font-mono text-sm font-semibold">
                      <Code className="w-4 h-4 text-orange-500 flex-shrink-0" />
                      Root files
                    </div>
                    <div className="px-4 py-3 text-sm text-muted-foreground">
                      <ul className="space-y-1.5 list-none">
                        <li>
                          <code className="text-xs bg-muted px-1 rounded">
                            AppShell.tsx
                          </code>{" "}
                          — Client component that renders the collapsible
                          sidebar, top navigation bar, and wraps every page in
                          the shared shell layout.
                        </li>
                        <li>
                          <code className="text-xs bg-muted px-1 rounded">
                            favicon.ico
                          </code>{" "}
                          — App icon shown in browser tabs and bookmarks.
                        </li>
                        <li>
                          <code className="text-xs bg-muted px-1 rounded">
                            globals.css
                          </code>{" "}
                          — Global Tailwind base styles, CSS custom properties
                          (theme tokens), and any app-wide overrides.
                        </li>
                        <li>
                          <code className="text-xs bg-muted px-1 rounded">
                            layout.tsx
                          </code>{" "}
                          — Root Next.js layout. Applies <code>metadata</code>,
                          wraps the app in <code>AppShell</code>, and sets the{" "}
                          <code>html</code>/<code>body</code> attributes.
                        </li>
                        <li>
                          <code className="text-xs bg-muted px-1 rounded">
                            metadata.ts
                          </code>{" "}
                          — Centralised Next.js <code>Metadata</code> object
                          (title, description, Open Graph, etc.) shared across
                          the app.
                        </li>
                        <li>
                          <code className="text-xs bg-muted px-1 rounded">
                            page.tsx
                          </code>{" "}
                          — Home page. Renders the hero section and floating
                          search bar.
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Naming Conventions */}
                <div>
                  <h3 className="font-medium mb-4 text-lg">
                    🏷️ Naming Conventions & URL Structure
                  </h3>
                  <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg mb-4">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-yellow-900">
                          Clean URL Structure!
                        </p>
                        <p className="text-yellow-800 text-sm">
                          Song directories now use only the song name for
                          cleaner URLs and better organization.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <h4 className="text-sm font-medium text-muted-foreground">
                        Artist Slugs (kebab-case)
                      </h4>
                      <ul className="text-sm space-y-1">
                        <li>
                          • &quot;Marília Mendonça&quot; →{" "}
                          <code>marilia-mendonca</code>
                        </li>
                        <li>
                          • &quot;Bruno e Marrone&quot; →{" "}
                          <code>bruno-e-marrone</code>
                        </li>
                        <li>
                          • &quot;Chitãozinho &amp; Xororó&quot; →{" "}
                          <code>chitaozinho-e-xororo</code>
                        </li>
                        <li>
                          • &quot;Zé Ramalho&quot; → <code>ze-ramalho</code>
                        </li>
                      </ul>
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-sm font-medium text-muted-foreground">
                        Song Slugs (song name only, kebab-case)
                      </h4>
                      <ul className="text-sm space-y-1">
                        <li>
                          • &quot;Marília Mendonça - Ausência.txt&quot; →{" "}
                          <code>ausencia/</code>
                        </li>
                        <li>
                          • &quot;Bruno e Marrone - Bijuteria.txt&quot; →{" "}
                          <code>bijuteria/</code>
                        </li>
                        <li>
                          • &quot;Chitãozinho &amp; Xororó -
                          Evidências.txt&quot; → <code>evidencias/</code>
                        </li>
                        <li>
                          • &quot;Charlie Brown Jr - Só os Loucos
                          Sabem.txt&quot; → <code>so-os-loucos-sabem/</code>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="mt-4 p-3 bg-gray-50 border border-gray-200 rounded-lg">
                    <h4 className="text-sm font-medium mb-2">URL Examples:</h4>
                    <ul className="text-xs text-muted-foreground space-y-1 font-mono">
                      <li>
                        • Artist page: <code>/artists/marilia-mendonca</code>
                      </li>
                      <li>
                        • Song page:{" "}
                        <code>/artists/marilia-mendonca/ausencia</code>
                      </li>
                      <li>
                        • Another song:{" "}
                        <code>/artists/bruno-e-marrone/bijuteria</code>
                      </li>
                      <li>
                        • Playlist page: <code>/playlist</code>
                      </li>
                      <li>
                        • Tools: <code>/playground/download-song</code>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </Card>{" "}
            {/* Features */}
            <Card className="p-6 mb-8" id="features">
              <h2 className="text-2xl font-semibold mb-6">Features Included</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-medium mb-3 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    🤖 Full Automation
                  </h3>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Automated song page creation from .txt files</li>
                    <li>• Auto-generated artist pages</li>
                    <li>• Automatic sidebar navigation updates</li>
                    <li>• Safe to run multiple times</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-medium mb-3 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    🎵 Smart Navigation
                  </h3>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Previous/Next song buttons</li>
                    <li>• Artist page navigation</li>
                    <li>• Home and settings access</li>
                    <li>• Floating menu with auto-advance timer</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-medium mb-3 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    📱 Responsive Design
                  </h3>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Mobile-friendly interface</li>
                    <li>• Touch-optimized controls</li>
                    <li>• Consistent styling across all pages</li>
                    <li>• Auto-advance timer (5s - 5min)</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-medium mb-3 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    🔧 Developer Friendly
                  </h3>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    <li>• Clean URL structure (song-name only)</li>
                    <li>• Proper page titles and SEO</li>
                    <li>• Preview mode for testing</li>
                    <li>• Comprehensive error handling</li>
                  </ul>
                </div>
              </div>
              <div className="mt-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                <h4 className="font-medium text-green-900 mb-2">
                  🎯 Current Status:
                </h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-700">14</div>
                    <div className="text-green-600">Artists</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-700">35</div>
                    <div className="text-green-600">Songs</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-700">
                      100%
                    </div>
                    <div className="text-green-600">Automated</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-700">✅</div>
                    <div className="text-green-600">Sidebar Ready</div>
                  </div>
                </div>
              </div>{" "}
            </Card>{" "}
            {/* Quick Commands Reference */}
            <Card className="p-6 mb-8" id="quick-commands">
              <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                <Terminal className="w-6 h-6" />
                Quick Commands Reference
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-medium mb-3 text-green-700">
                    ✨ Create Everything (Interactive)
                  </h3>
                  <div className="bg-black text-green-400 p-3 rounded-lg font-mono text-sm mb-2">
                    node scripts/create-song-pages.js
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Processes new-songs, creates all missing pages, and updates
                    sidebar navigation automatically. Includes built-in preview
                    mode and confirmation prompts.
                  </p>
                </div>

                <div>
                  <h3 className="font-medium mb-3 text-purple-700">
                    🔄 Update Sidebar Data (Optional)
                  </h3>
                  <div className="bg-black text-green-400 p-3 rounded-lg font-mono text-sm mb-2">
                    npm run generate-artists
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Regenerates static artists data for deployment. Usually not
                    needed since create-song-pages.js handles this
                    automatically.
                  </p>
                </div>
              </div>

              <div className="mt-6 p-4 bg-gray-50 border border-gray-200 rounded-lg">
                <h4 className="font-medium mb-2">💡 Complete Workflow:</h4>
                <ol className="text-sm text-muted-foreground space-y-1 list-decimal list-inside">
                  <li>
                    Add your .txt files to{" "}
                    <code className="bg-gray-200 px-1 rounded">
                      app/new-songs/
                    </code>{" "}
                    directory
                  </li>
                  <li>
                    Run{" "}
                    <code className="bg-gray-200 px-1 rounded">
                      node scripts/create-song-pages.js
                    </code>{" "}
                    - the script will show a preview and ask for confirmation
                  </li>
                  <li>
                    The script automatically creates pages and updates sidebar
                    navigation data
                  </li>
                  <li>
                    Your songs appear in the sidebar immediately - processed
                    files are moved to{" "}
                    <code className="bg-gray-200 px-1 rounded">
                      app/new-songs/processed/
                    </code>
                  </li>
                </ol>
              </div>
            </Card>
            {/* Sidebar Routing Fix */}
            <Card className="p-6 mb-8" id="sidebar-routing-fix">
              <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                <CheckCircle className="w-6 h-6" />
                Sidebar Routing Fix (Deployment Ready)
              </h2>

              <div className="bg-green-50 border border-green-200 p-4 rounded-lg mb-6">
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-green-900">
                      ✅ Deployment Issue Resolved!
                    </p>
                    <p className="text-green-800 text-sm">
                      The sidebar content is now available in all deployment
                      environments through static data generation.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="font-medium mb-3">What Was Fixed</h3>
                  <p className="text-muted-foreground mb-4">
                    The sidebar was not showing artists and songs in deployed
                    environments because the API relied on reading the file
                    system at runtime, which often fails in deployment
                    platforms.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="border rounded-lg p-4">
                      <h4 className="font-semibold text-red-700 mb-2">
                        ❌ Before (Problem)
                      </h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• API read file system at runtime</li>
                        <li>• Failed in deployment environments</li>
                        <li>• Empty sidebar in production</li>
                        <li>• Dependent on file permissions</li>
                      </ul>
                    </div>

                    <div className="border rounded-lg p-4">
                      <h4 className="font-semibold text-green-700 mb-2">
                        ✅ After (Solution)
                      </h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Static data bundled with app</li>
                        <li>• Works in all deployment environments</li>
                        <li>• Faster API responses</li>
                        <li>• Full TypeScript support</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-medium mb-3">Technical Implementation</h3>
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-2">
                        Static Data File
                      </h4>
                      <div className="bg-muted p-3 rounded-lg text-sm">
                        <code>lib/artists-data.ts</code> - Contains all artist
                        and song data with TypeScript interfaces
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-2">
                        Updated API Route
                      </h4>
                      <div className="bg-muted p-3 rounded-lg text-sm">
                        <code>app/api/artists/route.ts</code> - Now returns
                        static data instead of reading file system
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium text-muted-foreground mb-2">
                        Generation Script
                      </h4>
                      <div className="bg-muted p-3 rounded-lg text-sm">
                        <code>scripts/generate-artists-data.js</code> -
                        Regenerates static data from file structure
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  {" "}
                  <h3 className="font-medium mb-3">Keeping Data in Sync</h3>
                  <p className="text-muted-foreground mb-4">
                    When you add new artists or songs using the automation
                    scripts, you&apos;ll also need to update the static data:
                  </p>
                  <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg mb-4">
                    <h4 className="font-medium text-blue-900 mb-2">
                      After adding new content:
                    </h4>
                    <div className="space-y-2">
                      <div className="bg-black text-green-400 p-3 rounded-lg font-mono text-sm">
                        npm run generate-artists
                      </div>
                      <p className="text-sm text-blue-800">
                        This command regenerates the static data file to include
                        your new artists and songs in the sidebar.
                      </p>
                    </div>
                  </div>
                  <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-yellow-900">Important</p>
                        <p className="text-yellow-800 text-sm">
                          Remember to commit the updated{" "}
                          <code>lib/artists-data.ts</code> file and deploy your
                          changes for the sidebar to update in production.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="font-medium mb-3">Benefits of the Fix</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="text-sm font-medium mb-2">
                        🚀 Performance
                      </h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Faster API responses</li>
                        <li>• No file system operations</li>
                        <li>• Cached responses possible</li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium mb-2">
                        🌐 Deployment
                      </h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Works on Vercel, Netlify, etc.</li>
                        <li>• Static hosting compatible</li>
                        <li>• No runtime dependencies</li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium mb-2">
                        🔧 Development
                      </h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Full TypeScript support</li>
                        <li>• Easy to maintain</li>
                        <li>• Version control friendly</li>
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-sm font-medium mb-2">
                        ✅ Reliability
                      </h4>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• No file permission issues</li>
                        <li>• Consistent across environments</li>
                        <li>• Predictable behavior</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
            {/* Offline Library */}
            <Card className="p-6 mb-8" id="offline-library">
              <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                <Music className="w-6 h-6" />
                Spotify Playlist Offline Library
              </h2>
              <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg mb-6">
                <div className="flex items-start gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-blue-900">
                      🎵 Save Playlists for Offline Use
                    </p>
                    <p className="text-blue-800 text-sm">
                      Save your favorite Spotify playlists to an offline
                      library, export/import your collection, and browse without
                      an internet connection.
                    </p>
                  </div>
                </div>
              </div>

              {/* Overview */}
              <div className="mb-8">
                <h3 className="text-lg font-medium mb-4">Overview</h3>
                <p className="text-muted-foreground mb-4">
                  The Offline Library feature allows you to save Spotify
                  playlist data locally in your browser for offline access. Once
                  saved, you can browse, search, and manage your playlists even
                  without an internet connection. All data is stored in your
                  browser&apos;s local storage and persists between sessions.
                </p>
              </div>

              {/* How to Save Playlists */}
              <div className="mb-8">
                <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-sm">
                    1
                  </span>
                  Saving Playlists to Your Library
                </h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-muted-foreground mb-2">
                      After loading a Spotify playlist using the Playlist
                      Explorer:
                    </p>
                    <div className="bg-muted p-4 rounded-lg">
                      <ol className="list-decimal list-inside space-y-2 text-sm">
                        <li>Load any Spotify playlist by entering its URL</li>
                        <li>
                          Once the playlist loads, look for the &quot;Save to
                          Library&quot; button in the playlist header
                        </li>
                        <li>
                          Click the download icon to save the playlist to your
                          offline library
                        </li>
                        <li>
                          The playlist will be saved with a timestamp and can be
                          accessed offline
                        </li>
                      </ol>
                    </div>
                  </div>
                  <div className="bg-green-50 border border-green-200 p-4 rounded-lg">
                    <div className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-green-900">
                          Automatic Updates
                        </p>
                        <p className="text-green-800 text-sm">
                          If you save a playlist that&apos;s already in your
                          library, it will update the existing entry with the
                          latest data and a new timestamp.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Browsing Offline Library */}
              <div className="mb-8">
                <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-sm">
                    2
                  </span>
                  Browsing Your Offline Library
                </h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-muted-foreground mb-2">
                      Access your saved playlists anytime:
                    </p>
                    <div className="bg-muted p-4 rounded-lg">
                      <ol className="list-decimal list-inside space-y-2 text-sm">
                        <li>
                          Scroll down to the &quot;Offline Library&quot; section
                          on the Playlist Explorer page
                        </li>
                        <li>
                          Click &quot;Show/Hide Offline Library&quot; to expand
                          the section
                        </li>
                        <li>
                          Browse through your saved playlists displayed as cards
                        </li>
                        <li>
                          Each card shows the playlist name, owner, track count,
                          and save date
                        </li>
                        <li>
                          Click &quot;Load Playlist&quot; to view any saved
                          playlist offline
                        </li>
                      </ol>
                    </div>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-blue-900">
                          Offline Mode Indicator
                        </p>
                        <p className="text-blue-800 text-sm">
                          When viewing a playlist from your offline library,
                          you&apos;ll see a &quot;OFFLINE MODE&quot; indicator
                          to remind you that you&apos;re viewing saved data.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Managing Your Library */}
              <div className="mb-8">
                <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-sm">
                    3
                  </span>
                  Managing Your Library
                </h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Library Controls</h4>
                    <div className="bg-muted p-4 rounded-lg">
                      <ul className="space-y-2 text-sm">
                        <li>
                          <strong>Remove Playlists:</strong> Click the trash
                          icon on any playlist card to remove it from your
                          library
                        </li>
                        <li>
                          <strong>Export Library:</strong> Use the &quot;Export
                          Library&quot; button to download your entire library
                          as a JSON file
                        </li>
                        <li>
                          <strong>Import Library:</strong> Use the &quot;Import
                          Library&quot; button to restore playlists from a
                          previously exported JSON file
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">
                      Export & Import Features
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="p-4 border rounded-lg">
                        <h5 className="font-medium mb-2">Export</h5>
                        <ul className="text-sm space-y-1 text-muted-foreground">
                          <li>
                            • Downloads a JSON file with all your saved
                            playlists
                          </li>
                          <li>• Includes all track data and metadata</li>
                          <li>
                            • File named with current date for easy organization
                          </li>
                          <li>• Perfect for backing up your library</li>
                        </ul>
                      </div>
                      <div className="p-4 border rounded-lg">
                        <h5 className="font-medium mb-2">Import</h5>
                        <ul className="text-sm space-y-1 text-muted-foreground">
                          <li>• Restores playlists from exported JSON files</li>
                          <li>• Validates file format before importing</li>
                          <li>• Replaces your current library</li>
                          <li>• Great for transferring between devices</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Technical Details */}
              <div className="mb-8">
                <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-sm">
                    ⚙️
                  </span>
                  Technical Details
                </h3>
                <div className="space-y-4">
                  <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
                      <div>
                        <p className="font-medium text-yellow-900">
                          Storage Information
                        </p>
                        <ul className="text-yellow-800 text-sm mt-2 space-y-1">
                          <li>
                            • Data is stored in your browser&apos;s localStorage
                          </li>
                          <li>
                            • Persists between browser sessions and page
                            refreshes
                          </li>
                          <li>
                            • Limited by browser storage quotas (typically
                            5-10MB)
                          </li>
                          <li>• Data is isolated per browser and device</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-4 border rounded-lg">
                      <h4 className="font-medium mb-2">What&apos;s Saved</h4>
                      <ul className="text-sm space-y-1 text-muted-foreground">
                        <li>• Playlist metadata (name, description, owner)</li>
                        <li>
                          • Complete track listings with artist and album info
                        </li>
                        <li>• Album artwork URLs</li>
                        <li>• Spotify links for all items</li>
                        <li>• Save timestamp for each playlist</li>
                      </ul>
                    </div>
                    <div className="p-4 border rounded-lg">
                      <h4 className="font-medium mb-2">Limitations</h4>
                      <ul className="text-sm space-y-1 text-muted-foreground">
                        <li>• No audio playback (Spotify Premium required)</li>
                        <li>• Data limited to when playlist was saved</li>
                        <li>• Browser storage limits apply</li>
                        <li>• Preview URLs may expire over time</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Use Cases */}
              <div>
                <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-sm">
                    🎯
                  </span>
                  Perfect For
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-2 flex items-center gap-2">
                      <Music className="w-4 h-4" />
                      Music Enthusiasts
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Keep your favorite playlists accessible even when offline
                      for reference and discovery
                    </p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-2 flex items-center gap-2">
                      <Download className="w-4 h-4" />
                      Backup &amp; Archive
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Create backups of important playlists and maintain a
                      personal music database
                    </p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-2 flex items-center gap-2">
                      <Folder className="w-4 h-4" />
                      Research & Analysis
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Analyze playlist contents, track patterns, and music
                      trends offline
                    </p>
                  </div>
                </div>
              </div>
            </Card>
            {/* Download Song Tool */}
            <Card className="p-6 mb-8" id="download-song-tool">
              <h2 className="text-2xl font-semibold mb-6 flex items-center gap-2">
                <Download className="w-6 h-6" />
                Download Song Tool
              </h2>
              <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg mb-6">
                <div className="flex items-start gap-2">
                  <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="font-medium text-blue-900">
                      🎵 CifraClub Song Extractor
                    </p>
                    <p className="text-blue-800 text-sm">
                      Automatically extract song information from CifraClub URLs
                      and download as formatted text files.
                    </p>
                  </div>
                </div>
              </div>

              {/* Access Location */}
              <div className="mb-8">
                <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-sm">
                    📍
                  </span>
                  How to Access
                </h3>
                <div className="bg-muted p-4 rounded-lg mb-4">
                  <p className="text-sm mb-2">
                    Navigate to the Download Song Tool:
                  </p>
                  <code className="text-sm bg-background px-2 py-1 rounded">
                    /playground/download-song
                  </code>
                </div>
                <p className="text-sm text-muted-foreground">
                  Or access it directly at:{" "}
                  <code>http://localhost:3000/playground/download-song</code>
                </p>
              </div>

              {/* Features */}
              <div className="mb-8">
                <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-sm">
                    ✨
                  </span>
                  What It Extracts
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-green-50 rounded-lg">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <div>
                        <p className="font-medium text-green-900">
                          Artist Name
                        </p>
                        <p className="text-sm text-green-700">
                          From H2 element with class &quot;t3&quot;
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg">
                      <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                      <div>
                        <p className="font-medium text-blue-900">Song Title</p>
                        <p className="text-sm text-blue-700">
                          From H1 element with class &quot;t1&quot;
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg">
                      <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                      <div>
                        <p className="font-medium text-purple-900">
                          Musical Key
                        </p>
                        <p className="text-sm text-purple-700">
                          From span with id &quot;cifra_tom&quot;
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-orange-50 rounded-lg">
                      <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                      <div>
                        <p className="font-medium text-orange-900">
                          Cifra Content
                        </p>
                        <p className="text-sm text-orange-700">
                          Complete chord and lyrics from PRE tags
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* How to Use */}
              <div className="mb-8">
                <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-sm">
                    📋
                  </span>
                  How to Use
                </h3>
                <div className="space-y-4">
                  <div className="border-l-4 border-blue-500 pl-4">
                    <h4 className="font-medium text-blue-900 mb-1">
                      Step 1: Enter URL
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Paste any CifraClub song URL in the input field
                    </p>
                    <div className="bg-muted p-2 rounded mt-2 text-xs">
                      Example:{" "}
                      <code>
                        https://www.cifraclub.com.br/marilia-mendonca/ausencia/
                      </code>
                    </div>
                  </div>
                  <div className="border-l-4 border-green-500 pl-4">
                    <h4 className="font-medium text-green-900 mb-1">
                      Step 2: Extract Data
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Click &quot;Extract Song&quot; or press Enter to fetch and
                      parse the song information
                    </p>
                  </div>
                  <div className="border-l-4 border-purple-500 pl-4">
                    <h4 className="font-medium text-purple-900 mb-1">
                      Step 3: Review & Download
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Preview the extracted information and click &quot;Download
                      TXT&quot; to save the file
                    </p>
                  </div>
                </div>
              </div>

              {/* File Format */}
              <div className="mb-8">
                <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-sm">
                    📄
                  </span>
                  File Format
                </h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Filename Pattern:</h4>
                    <div className="bg-muted p-3 rounded-lg">
                      <code className="text-sm">
                        &quot;Artist - Song - Key.txt&quot;
                      </code>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      Example: <code>Marília Mendonça - Ausência - Am.txt</code>
                    </p>
                  </div>
                  <div>
                    <h4 className="font-medium mb-2">File Content:</h4>
                    <pre className="bg-muted p-3 rounded-lg text-sm">
                      {`Artist - Song (Key)

[Intro] Am  F  C  G

Am           F
  Verse lyrics here
C            G
  More lyrics here

[Chorus]
F            C
  Chorus lyrics
G            Am
  More chorus`}
                    </pre>
                  </div>
                </div>
              </div>

              {/* Technical Details */}
              <div className="mb-8">
                <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-sm">
                    ⚙️
                  </span>
                  Technical Details
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium mb-3">Extraction Methods:</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Uses regex patterns to parse HTML structure</li>
                      <li>• Handles special characters and accents</li>
                      <li>• Validates essential data before download</li>
                      <li>• Clean extraction without HTML tags</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium mb-3">Supported Sources:</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• ✅ CifraClub.com.br URLs only</li>
                      <li>• ✅ Individual song pages</li>
                      <li>• ❌ Artist listing pages</li>
                      <li>• ❌ Other cifra websites</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Use Cases */}
              <div>
                <h3 className="text-lg font-medium mb-4 flex items-center gap-2">
                  <span className="bg-primary text-primary-foreground w-6 h-6 rounded-full flex items-center justify-center text-sm">
                    🎯
                  </span>
                  Perfect For
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-2 flex items-center gap-2">
                      <Music className="w-4 h-4" />
                      Musicians
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Quickly save cifras for offline practice and study
                    </p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-2 flex items-center gap-2">
                      <Code className="w-4 h-4" />
                      Developers
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Extract song data for content management systems
                    </p>
                  </div>
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-medium mb-2 flex items-center gap-2">
                      <Folder className="w-4 h-4" />
                      Organizers
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Build personal cifra libraries with consistent formatting
                    </p>
                  </div>
                </div>
              </div>
            </Card>
            {/* Navigation */}
            <div className="text-center">
              <Button asChild>
                <Link href="/" className="flex items-center gap-2">
                  <Home className="w-4 h-4" />
                  Return to Home
                </Link>
              </Button>
            </div>
          </div>
          {/* end main content */}
        </div>
        {/* end flex layout */}
      </div>
    </div>
  );
}
