---
name: add-song
description: >-
  Adds one or more new songs to CifraManager from a Cifra Club URL, YouTube URL,
  Spotify URL, or plain "song and artist" text. Use whenever the user asks to
  add, import, or create a song page (or batch of songs) in this repository.
---

# Add Song to CifraManager

End-to-end workflow for adding a song to `app/artists/<artist-slug>/<song-slug>/page.tsx`, classifying new artists in `config/genres.json`, linking its YouTube practice video in `config/song-videos.json`, regenerating `lib/artists-data.ts`, and passing all repository integrity checks.

## Supported Inputs

- **Cifra Club URL**: `https://www.cifraclub.com.br/<artist>/<song>/` (including `m.cifraclub.com.br` or URLs with query/hash)
- **YouTube URL**: `youtube.com/watch?v=...`, `youtu.be/...`, `music.youtube.com/watch?v=...`, `youtube.com/shorts/...`
- **Spotify URL**: `open.spotify.com/track/...`, `open.spotify.com/intl-pt/track/...`, `spotify:track:...`
- **Song & artist text**: e.g., `"Evidências - Chitãozinho e Xororó"`, `"Deixa a vida me levar Zeca Pagodinho"`

## Workflow

### Step 1: Resolve Input to a Canonical Cifra Club URL

1. **If the user provided a Cifra Club URL**:
   - Use it directly (the helper script normalizes `m.cifraclub.com.br`, query params, and hashes).
   - If the URL points to `/letra/` or an artist root without a song slug, find the chord page URL `https://www.cifraclub.com.br/<artist-slug>/<song-slug>/`.

2. **If the user provided a YouTube or Spotify URL**:
   - Extract the song title and artist using [resolve-metadata.mjs](./scripts/resolve-metadata.mjs):
     ```bash
     node .agents/skills/add-song/scripts/resolve-metadata.mjs "<youtube-or-spotify-url>"
     ```
     *(Requires network access; if the sandbox blocks network, either use `search_web` on the URL/ID or retry the script outside the sandbox.)*
   - Clean any noise from the video/track title (e.g., `(Ao Vivo)`, `(Clipe Oficial)`, `[DVD ...]`, `- Topic`).
   - Use `search_web` with `site:cifraclub.com.br "<artist>" "<song>"` to find the canonical Cifra Club chord URL.

3. **If the user provided a song name and artist (plain text)**:
   - Use `search_web` with `site:cifraclub.com.br "<artist>" "<song>"` to find the canonical Cifra Club chord URL.
   - Prefer the primary chord page (`https://www.cifraclub.com.br/<artist-slug>/<song-slug>/`) for the requested artist. Avoid `/letra/` pages and avoid `/simplificada.html` unless the user specifically asks for the simplified version.
   - If the search returns multiple plausible artists or songs and the user's intent is ambiguous, ask the user to confirm before creating the page.

### Step 2: Check Existing Artists & Aliases (Dry Run)

Run [add-song.mjs](./scripts/add-song.mjs) with `--dry-run` first (or inspect its output) to verify slug resolution and duplicate detection:

```bash
node .agents/skills/add-song/scripts/add-song.mjs --url "<cifraclub-url>" --dry-run
```

Check the output carefully:
- **Existing song**: If `songExists` is true, stop and ask the user whether they want to overwrite it (if so, pass `--overwrite`).
- **Artist slug mismatch / fuzzy suggestions**: If the script reports fuzzy matches (or you spot an existing folder in `app/artists/` for the same artist under a slightly different slug, e.g. `pixote` vs `grupo-pixote`):
  1. Pass `--artist-slug <existing-folder-slug>` so you do **not** create a duplicate artist folder.
  2. Add `"<cifraclub-slug>": "<existing-folder-slug>"` to `ARTIST_ALIASES` in `lib/artist-aliases.ts` so future imports resolve automatically.
- **New artist**: If `artistExists` is false, pick one or more valid genre IDs from `config/genres.json` to pass via `--genre`:
  - `samba-pagode` (Samba / Pagode)
  - `sertanejo` (Sertanejo)
  - `pop-rock` (Pop Rock)
  - `forro` (Forró)
  - `axe` (Axé)
  - `mpb` (MPB)
  - `reggae` (Reggae)

### Step 2.5: Resolve a YouTube Practice Video

- **If the user originally provided a YouTube URL**: reuse that exact URL for `--youtube`.
- **Otherwise** (Cifra Club URL, Spotify URL, or plain text): use `search_web` with `site:youtube.com "<artist>" "<song>"` to find a good YouTube video for practicing along (prefer official audio / `- Topic` / studio or clean live recordings that allow embedding).
- If the user later wants to swap the video, they can use the `set-song-video` skill.

### Step 3: Fetch Cifra, Create Page(s), Update Genres & Video, and Regenerate Data

Run [add-song.mjs](./scripts/add-song.mjs) to fetch the chord sheet from Cifra Club, create the song page (and artist page if new), update `config/genres.json` (when `--genre` is supplied), save the YouTube video in `config/song-videos.json` (when `--youtube` is supplied), and regenerate `lib/artists-data.ts`:

```bash
node .agents/skills/add-song/scripts/add-song.mjs \
  --url "<cifraclub-url>" \
  [--artist-slug "<existing-slug>"] \
  [--artist-name "<Display Name>"] \
  [--song-name "<Song Title>"] \
  [--genre "<genre-id[,genre-id...]>"] \
  [--youtube "<youtube-url-or-id>"] \
  [--overwrite]
```

Notes:
- Fetching `cifraclub.com.br` requires network access. If the command fails due to sandbox network restrictions, retry only this command outside the sandbox.
- Pass `--artist-name` / `--song-name` when proper Portuguese accents or capitalization improve the display title (e.g., `--artist-name "Chitãozinho e Xororó" --song-name "Evidências"`).
- If the song is a crossover collaboration whose genre differs from the artist's default genres in `config/genres.json`, you may also add `/artists/<artist-slug>/<song-slug>` to `songGenreOverrides` in `config/genres.json` and re-run `pnpm run generate-artists`.
- If Cifra Club returns no `<pre>` block or blocks the request (e.g. 403/404), do not fabricate chords; report the issue to the user or check if there is an alternate canonical Cifra Club URL.

### Step 4: Verify Repository Integrity

Always run the four integrity checks after adding songs:

```bash
pnpm run test:song-pages-integrity
pnpm run test:genres-integrity
pnpm run test:song-videos-integrity
pnpm run test:artist-song-listing
```

All three must exit with code `0`:
- `test:song-pages-integrity` confirms filesystem pages and `lib/artists-data.ts` are in sync.
- `test:genres-integrity` confirms every artist in `app/artists/` is classified in `config/genres.json` with valid genre IDs.
- `test:artist-song-listing` confirms navigation generation works cleanly.

### Step 5: Report to User

Provide a concise summary with:
- Clickable link to the created song page (`app/artists/<artist-slug>/<song-slug>/page.tsx`) and artist page if newly created.
- App route: `/artists/<artist-slug>/<song-slug>`
- Source Cifra Club URL used.
- Linked YouTube video URL saved in `config/song-videos.json` (if found).
- Any genre classification or artist alias added.
