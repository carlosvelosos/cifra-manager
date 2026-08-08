"use client";

import { useState } from "react";

interface SongLayoutControlProps {
  artistSlug: string;
  songSlug: string;
  value: number | null;
  onChange: (value: number | null) => void;
}

export default function SongLayoutControl({
  artistSlug,
  songSlug,
  value,
  onChange,
}: SongLayoutControlProps) {
  const [saving, setSaving] = useState(false);

  async function handleChange(nextValue: string) {
    const columnCount = nextValue === "auto" ? null : Number(nextValue);
    setSaving(true);

    try {
      const response = await fetch("/api/song-layout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ artistSlug, songSlug, columnCount }),
      });

      if (!response.ok) throw new Error("Unable to save song layout");
      onChange(columnCount);
      window.dispatchEvent(
        new CustomEvent("song-layout-changed", { detail: columnCount }),
      );
    } catch (error) {
      console.error(error);
    } finally {
      setSaving(false);
    }
  }

  return (
    <label className="mt-2 flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
      <span>Columns</span>
      <select
        aria-label="Song columns"
        className="rounded border border-gray-300 bg-transparent px-2 py-1 text-xs dark:border-gray-600"
        value={value === null ? "auto" : value}
        onChange={(event) => void handleChange(event.target.value)}
        disabled={saving}
      >
        <option value="auto">Automatic</option>
        <option value="1">1</option>
        <option value="2">2</option>
        <option value="3">3</option>
        <option value="4">4</option>
      </select>
      {saving && <span>Saving…</span>}
    </label>
  );
}
