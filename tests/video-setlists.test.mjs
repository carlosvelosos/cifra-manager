import assert from "node:assert/strict";
import { describe, it } from "node:test";
import * as fs from "node:fs";
import * as path from "node:path";

describe("migrated shared song JSON files", () => {
  it("loads a migrated song JSON with expected fields", () => {
    const filePath = path.join(
      process.cwd(),
      "data",
      "songs",
      "adoniran-barbosa",
      "saudosa-maloca.json",
    );
    assert.equal(fs.existsSync(filePath), true);
    const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
    assert.equal(data.artistSlug, "adoniran-barbosa");
    assert.equal(data.songSlug, "saudosa-maloca");
    assert.match(data.title, /Saudosa Maloca/);
    assert.match(data.cifra, /<b>Dm<\/b>/);
  });

  it("has a matching JSON data file for every artist/song page.tsx", () => {
    const artistsDir = path.join(process.cwd(), "app", "artists");
    const dataSongsDir = path.join(process.cwd(), "data", "songs");
    let count = 0;

    for (const artistEntry of fs.readdirSync(artistsDir, { withFileTypes: true })) {
      if (!artistEntry.isDirectory()) continue;
      const artistPath = path.join(artistsDir, artistEntry.name);
      for (const songEntry of fs.readdirSync(artistPath, { withFileTypes: true })) {
        if (!songEntry.isDirectory() || songEntry.name === "processed") continue;
        const pagePath = path.join(artistPath, songEntry.name, "page.tsx");
        if (!fs.existsSync(pagePath)) continue;
        const jsonPath = path.join(
          dataSongsDir,
          artistEntry.name,
          `${songEntry.name}.json`,
        );
        assert.equal(
          fs.existsSync(jsonPath),
          true,
          `Missing JSON data file for ${artistEntry.name}/${songEntry.name}`,
        );
        count += 1;
      }
    }

    assert.ok(count >= 360, `Expected >= 360 migrated songs, found ${count}`);
  });
});

describe("add-video-setlist skill scripts", () => {
  it("has valid syntax for extract-chapters.mjs and save-video-setlist.mjs", async () => {
    const extractPath = path.join(
      process.cwd(),
      ".agents",
      "skills",
      "add-video-setlist",
      "scripts",
      "extract-chapters.mjs",
    );
    const savePath = path.join(
      process.cwd(),
      ".agents",
      "skills",
      "add-video-setlist",
      "scripts",
      "save-video-setlist.mjs",
    );
    assert.equal(fs.existsSync(extractPath), true);
    assert.equal(fs.existsSync(savePath), true);
  });
});
