#!/usr/bin/env node

/**
 * Focused regression checks for artists-data generation idempotency.
 */

const assert = require("assert");
const fs = require("fs");
const path = require("path");
const os = require("os");
const {
  buildArtistsDataFileContent,
  writeFileIfChanged,
} = require("./generate-artists-data");

async function run() {
  const artists = [
    {
      id: "sample-artist",
      name: "Sample Artist",
      href: "/artists/sample-artist",
      songs: [
        {
          title: "Song One",
          href: "/artists/sample-artist/song-one",
        },
      ],
    },
  ];

  const contentA = buildArtistsDataFileContent(artists);
  const contentB = buildArtistsDataFileContent(artists);
  assert.strictEqual(
    contentA,
    contentB,
    "Same payload should always generate identical output",
  );

  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "artists-data-test-"));
  const outFile = path.join(tempDir, "artists-data.ts");

  const firstWrite = await writeFileIfChanged(outFile, contentA);
  assert.strictEqual(
    firstWrite.written,
    true,
    "First write should create the file",
  );

  const firstStat = fs.statSync(outFile);

  const secondWrite = await writeFileIfChanged(outFile, contentA);
  assert.strictEqual(
    secondWrite.written,
    false,
    "Second write with identical content should be skipped",
  );

  const secondStat = fs.statSync(outFile);
  assert.strictEqual(
    firstStat.mtimeMs,
    secondStat.mtimeMs,
    "Skipped write should not change mtime",
  );

  const contentChanged = `${contentA}\n// changed`;
  const thirdWrite = await writeFileIfChanged(outFile, contentChanged);
  assert.strictEqual(
    thirdWrite.written,
    true,
    "Changed content should be written",
  );

  const thirdStat = fs.statSync(outFile);
  assert.ok(
    thirdStat.mtimeMs >= secondStat.mtimeMs,
    "Changed write should update file timestamps",
  );

  fs.rmSync(tempDir, { recursive: true, force: true });
  console.log("All idempotency checks passed.");
}

run().catch((error) => {
  console.error("Idempotency checks failed:", error);
  process.exit(1);
});
