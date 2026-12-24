---
name: add-video-setlist
description: >-
  Creates or updates a multi-song YouTube practice setlist (concert, session, or
  medley/pot-pourri) in config/video-setlists.json so chords and lyrics switch
  automatically as the video plays. Use whenever the user shares a multi-song
  YouTube video URL or asks to create/update a video setlist or medley page.
---

# Add Video Setlist to CifraManager

End-to-end workflow for creating a synced multi-song YouTube practice page at `/videos/<slug>` backed by `config/video-setlists.json`.

## Supported Inputs

- **YouTube URL or 11-character Video ID** (with chapters in the video description)
- **YouTube URL + pasted tracklist/timestamps** (for videos whose chapters aren't in the description)
- Optional hints: video type (`concert`, `session`, `medley`), key/capo notes, or section filters (e.g. `Intro, Refrão`)

## Workflow

### Step 1: Extract Video Metadata & Chapters

Run [extract-chapters.mjs](./scripts/extract-chapters.mjs) to fetch the YouTube video title, channel, and any chapter timestamps from the video page, and automatically match them against existing songs in `lib/artists-data.ts`:

```bash
node .agents/skills/add-video-setlist/scripts/extract-chapters.mjs "<youtube-url-or-id>"
```

*(Requires network access; if the sandbox blocks network, retry outside the sandbox or pass `--chapters-file <path>` with timestamps pasted by the user.)*

If the video has no timestamps in its description, ask the user for the tracklist/timestamps (or create the setlist with an empty `tracks: []` so they can stamp timestamps live in the Dev UI editor on `/videos/<slug>`).

### Step 2: Review Song Matches & Handle Missing Songs

Inspect the JSON output from `extract-chapters.mjs`:
- **Matched songs**: verify `artistSlug` and `songSlug` match the intended song in `data/songs/<artistSlug>/<songSlug>.json`.
- **Unmatched songs**:
  - If the song is not in CifraManager yet, offer to import it using the `add-song` skill first so it appears with full chords & lyrics.
  - Otherwise keep `artistSlug: null, songSlug: null` with a descriptive `label` (e.g. `"Fala / Intervalo"` or `"Song Title (not in library yet)"`).
- **Medleys / live key differences**:
  - Add `keyNote` (e.g. `"Video in G (cifra in A)"` or `"Capo 2"`) when the video key differs.
  - Add `note` (e.g. `"Only 1st verse + chorus"`) and optional `sections` (e.g. `["Intro", "Refrão"]`) for shortened medley segments.

### Step 3: Save to `config/video-setlists.json`

Use [save-video-setlist.mjs](./scripts/save-video-setlist.mjs) with a JSON payload (via `--file <path>` or stdin):

```bash
node .agents/skills/add-video-setlist/scripts/save-video-setlist.mjs --file "<payload.json>"
```

Payload shape:
```json
{
  "slug": "pagode-acustico-vol-1",
  "title": "Pagode Acústico - Pot-Pourri",
  "videoId": "dQw4w9WgXcQ",
  "kind": "medley",
  "leadSeconds": 2,
  "tracks": [
    {
      "id": "t1",
      "startSeconds": 0,
      "artistSlug": "exaltasamba",
      "songSlug": "telegrama",
      "keyNote": "Capo 2",
      "note": "1st verse + chorus",
      "sections": ["Intro", "Refrão"]
    }
  ]
}
```

### Step 4: Verify Integrity

Run the integrity check:
```bash
node scripts/test-video-setlists-integrity.js
```

Remind the user they can fine-tune exact timestamps live while watching on `/videos/<slug>` using the Dev UI **Edit** button in the docked side panel.
