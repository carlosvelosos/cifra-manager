import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, describe, it } from "node:test";
import { createPages } from "../lib/create-from-urls/create-service";
import { createFileSystemPageRepository } from "../lib/create-from-urls/filesystem-repository";
import { createArtistComponentName, createComponentName, dedupeCreatePageRequests, extractPreContents, extractSongInfoFromUrl, escapeForTemplateLiteral } from "../lib/create-from-urls/domain";
import { normalizeUrls, processUrls } from "../lib/create-from-urls/process-service";
import type { CreatePageRequest, PageRepository } from "../lib/create-from-urls/contracts";
import { createCifraClubFetcher } from "../lib/create-from-urls/remote-fetcher";

describe("create-from-urls domain", () => {
  it("accepts only HTTPS Cifra Club song URLs", () => {
    assert.deepEqual(extractSongInfoFromUrl("https://www.cifraclub.com.br/cassia-eller/malandragem/"), { artist: "cassia-eller", song: "malandragem" });
    assert.deepEqual(extractSongInfoFromUrl("https://www.cifraclub.com.br/marilia-mendonca/sem-sal-/"), { artist: "marilia-mendonca", song: "sem-sal" });
    assert.equal(extractSongInfoFromUrl("http://www.cifraclub.com.br/a/b"), null);
    assert.equal(extractSongInfoFromUrl("https://example.com/a/b"), null);
    assert.equal(extractSongInfoFromUrl("https://www.cifraclub.com.br/a"), null);
  });

  it("extracts the first pre block and decodes only supported entities", () => {
    assert.deepEqual(extractPreContents("<pre>A &amp; B &lt;b&gt;</pre><pre>second</pre>"), ["A & B &lt;b&gt;", "second"]);
  });

  it("normalizes inputs without changing their order", () => {
    assert.deepEqual(normalizeUrls([" a ", "", "b"]), ["a", "b"]);
    assert.equal(normalizeUrls(["a", 42]), null);
    assert.equal(normalizeUrls([]), null);
    assert.equal(normalizeUrls("not-an-array"), null);
  });

  it("deduplicates targets and preserves overwrite intent", () => {
    const pages = [
      { artist: "A", artistSlug: "a", song: "S", songSlug: "s", content: "one", url: "u1" },
      { artist: "A", artistSlug: "a", song: "S", songSlug: "s", content: "two", url: "u2", overwrite: true },
    ];
    const result = dedupeCreatePageRequests(pages);
    assert.equal(result.duplicatesRemoved, 1);
    assert.equal(result.dedupedPages[0].content, "two");
    assert.equal(result.dedupedPages[0].overwrite, true);
  });

  it("escapes template literal control characters", () => {
    assert.equal(escapeForTemplateLiteral("a`b\\c${d}"), "a\\`b\\\\c\\${d}");
  });

  it("generates valid component names when song or artist starts with a digit", () => {
    assert.equal(createComponentName("12 Horas"), "Song12HorasPage");
    assert.equal(createComponentName("Evidências"), "EvidenciasPage");
    assert.equal(createArtistComponentName("50-cent"), "Artist50CentPage");
    assert.equal(createArtistComponentName("panda-cantor"), "PandaCantorPage");
  });
});

describe("processUrls service", () => {
  it("keeps per-url failures isolated and returns results in input order", async () => {
    const repository: Pick<PageRepository, "inspect"> = {
      inspect: () => ({ resolvedSlug: "artist", aliasResolved: false, artistExists: false, songExists: false, suggestions: [] }),
    };
    const results = await processUrls(["bad", "https://www.cifraclub.com.br/artist/song"], {
      repository,
      fetchHtml: async () => "<pre>Artist - Song\n\n[C]lyrics</pre>",
    });
    assert.equal(results[0].status, "error");
    assert.equal(results[1].status, "success");
    assert.equal(results[1].content, "Artist - Song\n\n[C]lyrics");
  });
});

describe("remote fetch adapter", () => {
  it("maps unsuccessful responses and aborts timed-out requests", async () => {
    const failedFetcher = createCifraClubFetcher({ fetchImpl: async () => new Response("", { status: 503 }) });
    await assert.rejects(() => failedFetcher("https://www.cifraclub.com.br/a/b"), /Status code: 503/);
    let aborted = false;
    const slowFetcher = createCifraClubFetcher({ timeoutMs: 1, fetchImpl: async (_url, init) => new Promise((_resolve, reject) => {
      init?.signal?.addEventListener("abort", () => { aborted = true; reject(new DOMException("Aborted", "AbortError")); });
    }) });
    await assert.rejects(() => slowFetcher("https://www.cifraclub.com.br/a/b"), /timed out/);
    assert.equal(aborted, true);
  });
});

describe("createPages service", () => {
  const request = (overrides: Partial<CreatePageRequest> = {}): CreatePageRequest => ({ artist: "Artist", artistSlug: "artist", song: "Song", songSlug: "song", content: "lyrics", url: "https://www.cifraclub.com.br/artist/song", ...overrides });

  it("creates one target for duplicate requests and regenerates after mutation", async () => {
    const calls: CreatePageRequest[] = [];
    let regenerations = 0;
    const result = await createPages([request(), request({ content: "new", overwrite: true })], {
      repository: { createPage: async (page) => { calls.push(page); return { artist: page.artist, song: page.song, success: true, status: "updated" }; } },
      navigation: { regenerate: async () => { regenerations += 1; return { status: "written" }; } },
    });
    assert.equal(calls.length, 1);
    assert.equal(calls[0].overwrite, true);
    assert.equal(result.duplicatesRemoved, 1);
    assert.equal(result.navigationDataStatus, "written");
    assert.equal(regenerations, 1);
  });

  it("skips navigation regeneration when all page operations are unchanged", async () => {
    let regenerations = 0;
    const result = await createPages([request({ overwrite: true })], {
      repository: { createPage: async (page) => ({ artist: page.artist, song: page.song, success: true, status: "unchanged" }) },
      navigation: { regenerate: async () => { regenerations += 1; return { status: "written" }; } },
    });
    assert.equal(result.navigationDataStatus, "skipped");
    assert.equal(regenerations, 0);
  });
});

describe("filesystem page repository", () => {
  let directory: string;
  after(async () => { if (directory) await rm(directory, { recursive: true, force: true }); });

  it("creates, detects unchanged content, and updates on overwrite", async () => {
    directory = await mkdtemp(join(tmpdir(), "cifra-manager-create-"));
    const artistsDir = join(directory, "artists");
    const dataSongsDir = join(directory, "data-songs");
    const repository = createFileSystemPageRepository(artistsDir, dataSongsDir);
    const page: CreatePageRequest = { artist: "Artist", artistSlug: "artist", song: "Song", songSlug: "song", content: "lyrics", url: "https://www.cifraclub.com.br/artist/song" };
    const created = await repository.createPage(page);
    assert.equal(created.success, true);
    assert.equal(created.status, "created");
    assert.equal(repository.inspect("artist", "song").songExists, true);
    const unchanged = await repository.createPage({ ...page, overwrite: true });
    assert.equal(unchanged.status, "unchanged");
    const updated = await repository.createPage({ ...page, content: "new lyrics", overwrite: true });
    assert.equal(updated.status, "updated");
    assert.match(await readFile(join(dataSongsDir, "artist", "song.json"), "utf8"), /new lyrics/);
    assert.match(await readFile(join(artistsDir, "artist", "song", "page.tsx"), "utf8"), /@\/data\/songs\/artist\/song\.json/);
  });
});
