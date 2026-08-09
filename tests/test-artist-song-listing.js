const assert = require("node:assert/strict");
const fs = require("node:fs").promises;
const os = require("node:os");
const path = require("node:path");
const { generateArtistsData } = require("../scripts/generate-artists-data");

async function writeSongPage(root, artist, song) {
  const songPath = path.join(root, "app", "artists", artist, song);
  await fs.mkdir(songPath, { recursive: true });
  await fs.writeFile(path.join(songPath, "page.tsx"), "export default function SongPage() { return null; }\n");
}

async function readGeneratedArtistsData(outputPath) {
  const source = await fs.readFile(outputPath, "utf8");
  const match = source.match(/export const artistsData: Artist\[\] = ([\s\S]*);\s*$/);
  assert.ok(match, "artists-data.ts should export the generated artistsData value");
  return JSON.parse(match[1]);
}

async function main() {
  const tempRoot = await fs.mkdtemp(path.join(os.tmpdir(), "cifra-manager-artist-listing-"));
  const originalCwd = process.cwd();
  const artist = "test-artist";
  const existingSong = "existing-song";
  const newSong = "new-song-created-from-url";

  try {
    await writeSongPage(tempRoot, artist, existingSong);
    await fs.mkdir(path.join(tempRoot, "lib"), { recursive: true });
    process.chdir(tempRoot);

    const firstGeneration = await generateArtistsData();
    assert.equal(firstGeneration.status, "written");
    const outputPath = path.join(tempRoot, "lib", "artists-data.ts");
    const firstData = await readGeneratedArtistsData(outputPath);
    assert.deepEqual(firstData.find((entry) => entry.id === artist).songs.map((song) => song.href), [
      `/artists/${artist}/${existingSong}`,
    ]);

    await writeSongPage(tempRoot, artist, newSong);
    const secondGeneration = await generateArtistsData();
    assert.equal(secondGeneration.status, "written");

    const updatedData = await readGeneratedArtistsData(outputPath);
    const updatedArtist = updatedData.find((entry) => entry.id === artist);
    assert.ok(updatedArtist, "the generated list should retain the artist");
    assert.deepEqual(updatedArtist.songs.map((song) => song.href).sort(), [
      `/artists/${artist}/${existingSong}`,
      `/artists/${artist}/${newSong}`,
    ]);

    const sidebarSource = await fs.readFile(path.join(originalCwd, "components", "ui", "sidebar.tsx"), "utf8");
    const artistPageSource = await fs.readFile(path.join(originalCwd, "components", "artist-page.tsx"), "utf8");
    assert.match(sidebarSource, /import \{ artistsData \} from "@\/lib\/artists-data"/);
    assert.match(artistPageSource, /import \{ artistsData \} from "@\/lib\/artists-data"/);
    assert.match(artistPageSource, /artistData\?\.songs\.map/);
    assert.match(sidebarSource, /artist\.songs\.map/);

    console.log("✅ Artist song listing functional test passed.");
  } finally {
    process.chdir(originalCwd);
    await fs.rm(tempRoot, { recursive: true, force: true });
  }
}

main().catch((error) => {
  console.error("❌ Artist song listing functional test failed:", error);
  process.exitCode = 1;
});
