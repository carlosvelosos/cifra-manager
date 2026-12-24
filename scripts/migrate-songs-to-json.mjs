#!/usr/bin/env node

/**
 * One-time migration script: extracts embedded `const cifra = \`...\`` strings
 * from app/artists/<artist>/<song>/page.tsx into data/songs/<artist>/<song>.json
 * and rewrites each song page to import its shared JSON data file.
 *
 * Usage: node scripts/migrate-songs-to-json.mjs [--dry-run]
 */

import * as fs from "node:fs";
import * as path from "node:path";

const rootDir = process.cwd();
const artistsDir = path.join(rootDir, "app", "artists");
const dataSongsDir = path.join(rootDir, "data", "songs");
const dryRun = process.argv.includes("--dry-run");

function extractTemplateLiteral(source, startIndex) {
  let output = "";
  let i = startIndex;
  while (i < source.length) {
    const ch = source[i];
    if (ch === "\\") {
      const next = source[i + 1];
      if (next === undefined) {
        output += "\\";
        i += 1;
      } else if (next === "`") {
        output += "`";
        i += 2;
      } else if (next === "\\") {
        output += "\\";
        i += 2;
      } else if (next === "$") {
        output += "$";
        i += 2;
      } else if (next === "n") {
        output += "\n";
        i += 2;
      } else if (next === "r") {
        output += "\r";
        i += 2;
      } else if (next === "t") {
        output += "\t";
        i += 2;
      } else {
        output += next;
        i += 2;
      }
      continue;
    }
    if (ch === "`") {
      return { value: output, endIndex: i };
    }
    output += ch;
    i += 1;
  }
  throw new Error("Unterminated template literal");
}

function buildMigratedPage({ componentName, artistSlug, songSlug }) {
  return `import SongPageDisplay from "@/components/song-page-display";
import FloatingMenu from "@/components/floating-menu";
import { convertToStructure } from "@/lib/parsers/cifra-converter";
import songData from "@/data/songs/${artistSlug}/${songSlug}.json";

const [title, ...restOfCifra] = songData.cifra.split("\\n\\n");
const chordsSectionIndex = restOfCifra.findIndex((line) =>
  line.includes("----------------- Acordes -----------------")
);
const mainCifra =
  chordsSectionIndex === -1
    ? restOfCifra.join("\\n\\n")
    : restOfCifra.slice(0, chordsSectionIndex).join("\\n\\n");

export default function ${componentName}() {
  const cifraStructure = convertToStructure(mainCifra || "", title || "", songData.url || "");
  return (
    <>
      <SongPageDisplay title={title || ""} cifraData={cifraStructure} artistSlug="${artistSlug}" songSlug="${songSlug}" />
      <FloatingMenu />
    </>
  );
}
`;
}

function atomicWrite(filePath, content) {
  const dir = path.dirname(filePath);
  fs.mkdirSync(dir, { recursive: true });
  const tmp = `${filePath}.${process.pid}.${Date.now()}.tmp`;
  try {
    fs.writeFileSync(tmp, content, "utf8");
    fs.renameSync(tmp, filePath);
  } finally {
    if (fs.existsSync(tmp)) fs.rmSync(tmp, { force: true });
  }
}

function main() {
  const artistEntries = fs
    .readdirSync(artistsDir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

  let migrated = 0;
  let skippedAlreadyMigrated = 0;
  const errors = [];

  for (const artistSlug of artistEntries) {
    const artistPath = path.join(artistsDir, artistSlug);
    const songEntries = fs
      .readdirSync(artistPath, { withFileTypes: true })
      .filter((d) => d.isDirectory() && d.name !== "processed")
      .map((d) => d.name)
      .sort();

    for (const songSlug of songEntries) {
      const pagePath = path.join(artistPath, songSlug, "page.tsx");
      if (!fs.existsSync(pagePath)) continue;

      const source = fs.readFileSync(pagePath, "utf8");
      if (source.includes(`@/data/songs/${artistSlug}/${songSlug}.json`)) {
        skippedAlreadyMigrated += 1;
        continue;
      }

      const cifraDeclMatch = source.match(/const\s+cifra\s*=\s*`/);
      if (!cifraDeclMatch || cifraDeclMatch.index === undefined) {
        errors.push(`No \`const cifra = \` found in ${artistSlug}/${songSlug}/page.tsx`);
        continue;
      }

      const startIdx = cifraDeclMatch.index + cifraDeclMatch[0].length;
      let cifra;
      try {
        ({ value: cifra } = extractTemplateLiteral(source, startIdx));
      } catch (err) {
        errors.push(`Failed parsing cifra in ${artistSlug}/${songSlug}: ${err.message}`);
        continue;
      }

      const urlCommentMatch = source.match(/\/\/\s*URL:\s*(\S+)/);
      const convertUrlMatch = source.match(
        /convertToStructure\([^,]+,\s*[^,]+,\s*"([^"]*)"\)/,
      );
      const url = (urlCommentMatch?.[1] || convertUrlMatch?.[1] || "").trim();

      const fnMatch = source.match(/export\s+default\s+function\s+([A-Za-z_$][A-Za-z0-9_$]*)\s*\(/);
      const componentName = fnMatch?.[1] || "SongPage";

      const normalizedCifra = cifra.replace(/\r\n/g, "\n");
      const firstBlock = normalizedCifra.split("\n\n")[0]?.trim() || "";
      const title = firstBlock.split("\n")[0]?.trim() || `${artistSlug} - ${songSlug}`;

      const jsonRecord = {
        title,
        artistSlug,
        songSlug,
        url,
        cifra: normalizedCifra,
      };

      const jsonPath = path.join(dataSongsDir, artistSlug, `${songSlug}.json`);
      const nextPageContent = buildMigratedPage({
        componentName,
        artistSlug,
        songSlug,
      });

      if (!dryRun) {
        atomicWrite(jsonPath, `${JSON.stringify(jsonRecord, null, 2)}\n`);
        atomicWrite(pagePath, nextPageContent);
      }

      migrated += 1;
    }
  }

  console.log(`Migrated: ${migrated}, Already migrated: ${skippedAlreadyMigrated}, Errors: ${errors.length}`);
  if (errors.length > 0) {
    for (const err of errors) console.error(`- ${err}`);
    process.exit(1);
  }
}

main();
