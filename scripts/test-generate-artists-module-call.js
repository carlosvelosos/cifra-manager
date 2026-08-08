#!/usr/bin/env node

const assert = require("assert");
const { generateArtistsData } = require("./generate-artists-data");

async function run() {
  const result = await generateArtistsData();

  assert.ok(
    result && typeof result === "object",
    "Expected generateArtistsData() to return an object",
  );
  assert.strictEqual(
    result.success,
    true,
    "Expected generateArtistsData() to resolve successfully",
  );
  assert.ok(
    ["written", "unchanged"].includes(result.status),
    "Expected a status of 'written' or 'unchanged'",
  );
  assert.ok(
    typeof result.artistCount === "number",
    "Expected artistCount to be a number",
  );
  assert.ok(
    typeof result.songCount === "number",
    "Expected songCount to be a number",
  );

  console.log("Module call regression test passed");
}

run().catch((error) => {
  console.error("Module call regression test failed", error);
  process.exit(1);
});
