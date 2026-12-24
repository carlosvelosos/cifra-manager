---
name: set-song-video
description: >-
  Sets, replaces, or removes the embedded YouTube practice video for an existing
  song page in CifraManager (`config/song-videos.json`). Use whenever the user
  provides a YouTube link/ID to attach to or update on a song page.
---

# Set or Replace a Song's YouTube Video

Updates `config/song-videos.json` so the floating YouTube practice player on a song page uses the requested YouTube video (and optional start timestamp).

## Supported Inputs

- **Song target**:
  - Song title and/or artist name (e.g., `"Saudosa Maloca"`, `"Jorge e Mateus - Fogueira"`)
  - Route or key (e.g., `/artists/adoniran-barbosa/saudosa-maloca` or `adoniran-barbosa/saudosa-maloca`)
- **YouTube video**:
  - Any YouTube URL: `youtube.com/watch?v=...`, `youtu.be/...`, `music.youtube.com/watch?v=...`, `youtube.com/shorts/...`, `youtube.com/embed/...` (including `?t=...` / `?start=...` timestamps)
  - Or a raw 11-character YouTube video ID
  - Or a request to remove/unlink the video (`--remove`)

## Workflow

### Step 1: Identify the Exact Song Slug

If the user gave a plain-text song/artist name instead of an exact route/slug, search existing songs first:

```bash
node .agents/skills/set-song-video/scripts/set-song-video.mjs --find "<artist or song query>"
```

- If multiple plausible songs match, ask the user which one they mean before editing.
- If no song matches, inform the user (they can add the song first with the `add-song` skill).

### Step 2: Update `config/song-videos.json`

Run [set-song-video.mjs](./scripts/set-song-video.mjs):

```bash
node .agents/skills/set-song-video/scripts/set-song-video.mjs \
  --artist "<artist-slug>" \
  --song "<song-slug>" \
  --youtube "<youtube-url-or-id>" \
  [--start <seconds>]
```

Or using `--route`:

```bash
node .agents/skills/set-song-video/scripts/set-song-video.mjs \
  --route "/artists/<artist-slug>/<song-slug>" \
  --youtube "<youtube-url-or-id>"
```

To remove a song's linked video:

```bash
node .agents/skills/set-song-video/scripts/set-song-video.mjs \
  --artist "<artist-slug>" \
  --song "<song-slug>" \
  --remove
```

### Step 3: Verify Integrity

Run the video config integrity check:

```bash
pnpm run test:song-videos-integrity
```

### Step 4: Report to User

Provide a brief summary including:
- Song route (`/artists/<artist-slug>/<song-slug>`) and link to [config/song-videos.json](../../../config/song-videos.json)
- Whether the video was **added**, **replaced** (showing previous vs new video ID), or **removed**
- The YouTube watch URL configured.
