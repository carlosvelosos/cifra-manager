#!/usr/bin/env node

/**
 * Validates and saves a video setlist entry into config/video-setlists.json.
 *
 * Usage:
 *   node .agents/skills/add-video-setlist/scripts/save-video-setlist.mjs --file <payload.json>
 */

import * as fs from "node:fs";
import * as path from "node:path";

const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const YOUTUBE_ID_REGEX = /^[a-zA-Z0-9_-]{11}$/;

function atomicWrite(filePath, content) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  const tmp = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  try {
    fs.writeFileSync(tmp, content, "utf8");
    fs.renameSync(tmp, filePath);
  } finally {
    if (fs.existsSync(tmp)) fs.rmSync(tmp, { force: true });
  }
}

function main() {
  const args = process.argv.slice(2);
  let fileArg = "";
  for (let i = 0; i < args.length; i += 1) {
    if (args[i] === "--file") fileArg = args[++i] || "";
  }

  const rawJson = fileArg
    ? fs.readFileSync(fileArg, "utf8")
    : fs.readFileSync(0, "utf8");
  const payload = JSON.parse(rawJson);

  const slug = String(payload.slug || "").trim().toLowerCase();
  const title = String(payload.title || "").trim();
  const videoId = String(payload.videoId || "").trim();
  const kind = ["concert", "session", "medley"].includes(payload.kind)
    ? payload.kind
    : "concert";
  const leadSeconds =
    typeof payload.leadSeconds === "number" && Number.isFinite(payload.leadSeconds)
      ? Math.max(0, Math.min(10, Math.floor(payload.leadSeconds)))
      : 2;

  if (!SLUG_REGEX.test(slug)) throw new Error(`Invalid slug: "${slug}"`);
  if (!title) throw new Error("Title is required");
  if (!YOUTUBE_ID_REGEX.test(videoId)) throw new Error(`Invalid videoId: "${videoId}"`);

  const rawTracks = Array.isArray(payload.tracks) ? payload.tracks : [];
  const tracks = rawTracks
    .map((t, idx) => {
      const startSeconds = Math.max(0, Math.floor(Number(t.startSeconds) || 0));
      const clean = {
        id: String(t.id || `t${idx + 1}`).trim(),
        startSeconds,
        artistSlug: t.artistSlug ? String(t.artistSlug).trim() : null,
        songSlug: t.songSlug ? String(t.songSlug).trim() : null,
      };
      if (
        typeof t.endSeconds === "number" &&
        Number.isFinite(t.endSeconds) &&
        t.endSeconds > startSeconds
      ) {
        clean.endSeconds = Math.floor(t.endSeconds);
      }
      if (t.label && String(t.label).trim()) clean.label = String(t.label).trim();
      if (t.keyNote && String(t.keyNote).trim()) clean.keyNote = String(t.keyNote).trim();
      if (t.note && String(t.note).trim()) clean.note = String(t.note).trim();
      if (Array.isArray(t.sections)) {
        const sections = t.sections.map((s) => String(s).trim()).filter(Boolean);
        if (sections.length > 0) clean.sections = sections;
      }
      return clean;
    })
    .sort((a, b) => a.startSeconds - b.startSeconds);

  const configPath = path.join(process.cwd(), "config", "video-setlists.json");
  const current = fs.existsSync(configPath)
    ? JSON.parse(fs.readFileSync(configPath, "utf8"))
    : {};

  const entry = {
    title,
    videoId,
    kind,
    leadSeconds,
    tracks,
  };
  if (payload.channel && String(payload.channel).trim()) {
    entry.channel = String(payload.channel).trim();
  }
  if (payload.description && String(payload.description).trim()) {
    entry.description = String(payload.description).trim();
  }

  current[slug] = entry;
  const sorted = Object.fromEntries(
    Object.entries(current).sort(([a], [b]) => a.localeCompare(b)),
  );
  atomicWrite(configPath, `${JSON.stringify(sorted, null, 2)}\n`);

  console.log(
    JSON.stringify(
      {
        ok: true,
        slug,
        route: `/videos/${slug}`,
        tracksSaved: tracks.length,
      },
      null,
      2,
    ),
  );
}

main();
