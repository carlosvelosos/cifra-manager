"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { ExternalLink, Loader2, Music } from "lucide-react";

interface ProcessedUrl {
  url: string;
  status: "success" | "error" | "exists";
  artist?: string;
  artistSlug?: string;
  song?: string;
  songSlug?: string;
  content?: string;
  error?: string;
  artistExists?: boolean;
  songExists?: boolean;
  artistPath?: string;
  songPath?: string;
  aliasResolved?: boolean;
  originalSlug?: string;
  suggestions?: string[];
}

interface CreationResult {
  artist: string;
  song: string;
  success: boolean;
  error?: string;
}

interface StreamEvent {
  type: "log" | "done" | "error";
  message?: string;
  data?: unknown;
}

interface ProcessDoneData {
  results: ProcessedUrl[];
}

interface CreateDoneData {
  results: CreationResult[];
  dataRegenerated?: boolean;
  dataRegenError?: string;
}

interface ConfirmedCreationSummary {
  selectedCount: number;
  overwriteCount: number;
  orderedUrls: string[];
}

export default function CreateFromUrlsPage() {
  const [urls, setUrls] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [isCreating, setIsCreating] = useState(false);
  const [processedUrls, setProcessedUrls] = useState<ProcessedUrl[]>([]);
  const [creationResults, setCreationResults] = useState<CreationResult[]>([]);
  const [selectedUrls, setSelectedUrls] = useState<Set<string>>(new Set());
  const [overwriteUrls, setOverwriteUrls] = useState<Set<string>>(new Set());
  const [confirmedCreationSummary, setConfirmedCreationSummary] =
    useState<ConfirmedCreationSummary | null>(null);
  const [logLines, setLogLines] = useState<string[]>([]);

  const appendLog = (message: string) => {
    setLogLines((prev) => [...prev, message]);
  };

  const consumeNdjsonStream = async <T,>(
    response: Response,
  ): Promise<T | null> => {
    if (!response.body) {
      throw new Error("No response stream available");
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    let doneData: T | null = null;

    while (true) {
      const { value, done } = await reader.read();
      if (done) {
        break;
      }

      buffer += decoder.decode(value, { stream: true });

      let lineBreakIndex = buffer.indexOf("\n");
      while (lineBreakIndex !== -1) {
        const rawLine = buffer.slice(0, lineBreakIndex).trim();
        buffer = buffer.slice(lineBreakIndex + 1);

        if (rawLine.length > 0) {
          let event: StreamEvent | null = null;

          try {
            event = JSON.parse(rawLine) as StreamEvent;
          } catch {
            appendLog(`STREAM: ignored malformed event -> ${rawLine}`);
          }

          if (event) {
            if (event.type === "log" && event.message) {
              appendLog(event.message);
            }

            if (event.type === "error") {
              appendLog(`ERROR: ${event.message || "Unknown stream error"}`);
            }

            if (event.type === "done") {
              doneData = (event.data as T) || null;
            }
          }
        }

        lineBreakIndex = buffer.indexOf("\n");
      }
    }

    const remaining = buffer.trim();
    if (remaining.length > 0) {
      try {
        const event = JSON.parse(remaining) as StreamEvent;
        if (event.type === "log" && event.message) {
          appendLog(event.message);
        }
        if (event.type === "error") {
          appendLog(`ERROR: ${event.message || "Unknown stream error"}`);
        }
        if (event.type === "done") {
          doneData = (event.data as T) || null;
        }
      } catch {
        appendLog(`STREAM: ignored trailing malformed event -> ${remaining}`);
      }
    }

    return doneData;
  };

  const handleProcess = async () => {
    setIsProcessing(true);
    setProcessedUrls([]);
    setCreationResults([]);
    setSelectedUrls(new Set());
    setOverwriteUrls(new Set());
    setConfirmedCreationSummary(null);
    setLogLines([]);

    try {
      const urlList = urls
        .split("\n")
        .map((u) => u.trim())
        .filter((u) => u.length > 0);

      if (urlList.length === 0) {
        alert("Please enter at least one URL");
        return;
      }

      appendLog(`INPUT URLS: ${urlList.length}`);
      urlList.forEach((url, index) => {
        appendLog(`INPUT ${index + 1}/${urlList.length}: ${url}`);
      });
      appendLog("PROCESS: start");

      const response = await fetch("/api/process-urls", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ urls: urlList }),
      });

      if (!response.ok) {
        let message = "Failed to process URLs";
        try {
          const errorData = await response.json();
          if (errorData?.error) {
            message = errorData.error;
          }
        } catch {
          // Keep default error message.
        }
        throw new Error(message);
      }

      const doneData = await consumeNdjsonStream<ProcessDoneData>(response);
      const results = doneData?.results || [];
      setProcessedUrls(results);

      appendLog("PROCESS RESULTS: start");
      results.forEach((result, index) => {
        appendLog(
          `PROCESS RESULT ${index + 1}/${results.length}: ${result.artist || "Unknown Artist"} - ${result.song || "Unknown Song"} status=${result.status}`,
        );
        appendLog(`PROCESS RESULT URL: ${result.url}`);

        if (result.error) {
          appendLog(`PROCESS RESULT ERROR: ${result.error}`);
        }

        if (result.status === "success") {
          appendLog(
            `PROCESS RESULT ARTIST: ${result.artist} (${result.artistExists ? "exists" : "will be created"})`,
          );
          if (result.aliasResolved) {
            appendLog(
              `PROCESS RESULT ALIAS: mapped from ${result.originalSlug}`,
            );
          }
          if (result.suggestions && result.suggestions.length > 0) {
            appendLog(
              `PROCESS RESULT SUGGESTIONS: ${result.suggestions.join(", ")}`,
            );
          }
          appendLog(
            `PROCESS RESULT SONG: ${result.song} (${result.songExists ? "exists" : "will be created"})`,
          );
          appendLog(
            `PROCESS RESULT LOCATION: /artists/${result.artistSlug}/${result.songSlug}`,
          );
        }

        if (result.status === "exists") {
          appendLog(
            `PROCESS RESULT EXISTING PATH: ${result.songPath || "(path unavailable)"}`,
          );
          appendLog(
            "PROCESS RESULT OVERWRITE: available via checkbox in Processing Results",
          );
        }
      });
      appendLog("PROCESS RESULTS: end");

      // Auto-select successful URLs that don't exist yet
      const autoSelect = new Set<string>();
      results.forEach((result: ProcessedUrl) => {
        if (result.status === "success" && !result.songExists) {
          autoSelect.add(result.url);
        }
      });
      setSelectedUrls(autoSelect);
      setOverwriteUrls(new Set()); // Reset overwrite selections
      appendLog(
        `PROCESS: done results=${results.length} autoSelected=${autoSelect.size}`,
      );
    } catch (error) {
      console.error("Error processing URLs:", error);
      appendLog(
        `PROCESS ERROR: ${error instanceof Error ? error.message : "Unknown error"}`,
      );
      alert("Failed to process URLs. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCreate = async () => {
    const pagesToCreate = processedUrls.filter(
      (url) =>
        (url.status === "success" || url.status === "exists") &&
        selectedUrls.has(url.url),
    );

    if (pagesToCreate.length === 0) {
      alert("Please select at least one URL to create pages from");
      return;
    }

    setConfirmedCreationSummary({
      selectedCount: pagesToCreate.length,
      overwriteCount: pagesToCreate.filter((page) =>
        overwriteUrls.has(page.url),
      ).length,
      orderedUrls: pagesToCreate.map((page) => page.url),
    });
    setIsCreating(true);
    appendLog(`CREATE: start selected=${pagesToCreate.length}`);
    pagesToCreate.forEach((page, index) => {
      appendLog(
        `CREATE INPUT ${index + 1}/${pagesToCreate.length}: ${page.url}`,
      );
    });

    try {
      const pages = pagesToCreate.map((url) => ({
        artist: url.artist!,
        artistSlug: url.artistSlug!,
        song: url.song!,
        songSlug: url.songSlug!,
        content: url.content!,
        url: url.url,
        overwrite: overwriteUrls.has(url.url),
      }));

      const response = await fetch("/api/create-pages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ pages }),
      });

      if (!response.ok) {
        let message = "Failed to create pages";
        try {
          const errorData = await response.json();
          if (errorData?.error) {
            message = errorData.error;
          }
        } catch {
          // Keep default error message.
        }
        throw new Error(message);
      }

      const doneData = await consumeNdjsonStream<CreateDoneData>(response);
      const results = doneData?.results || [];
      setCreationResults(results);
      appendLog(`CREATE: done results=${results.length}`);

      if (doneData?.dataRegenerated) {
        appendLog("REGEN: success");
      } else {
        appendLog(
          `REGEN: failed ${doneData?.dataRegenError ? `error=${doneData.dataRegenError}` : ""}`,
        );
      }

      // Append completion summary to the main sequential log.
      const successCount = results.filter(
        (r: CreationResult) => r.success,
      ).length;
      appendLog(
        `SUMMARY: Successfully created ${successCount} of ${results.length} pages`,
      );

      if (doneData?.dataRegenerated) {
        appendLog("SUMMARY: Navigation data has been regenerated");
        appendLog(
          "SUMMARY: IMPORTANT: Please refresh the page to see the updated song list in artist pages",
        );
      } else {
        appendLog("SUMMARY: Warning: Failed to regenerate navigation data");
      }
    } catch (error) {
      console.error("Error creating pages:", error);
      appendLog(
        `CREATE ERROR: ${error instanceof Error ? error.message : "Unknown error"}`,
      );
      alert("Failed to create pages. Please try again.");
    } finally {
      setIsCreating(false);
    }
  };

  const toggleSelection = (url: string) => {
    const newSelection = new Set(selectedUrls);
    if (newSelection.has(url)) {
      newSelection.delete(url);
      // Also remove from overwrite if deselecting
      const newOverwrite = new Set(overwriteUrls);
      newOverwrite.delete(url);
      setOverwriteUrls(newOverwrite);
    } else {
      newSelection.add(url);
    }
    setSelectedUrls(newSelection);
  };

  const toggleOverwrite = (url: string) => {
    const newOverwrite = new Set(overwriteUrls);
    if (newOverwrite.has(url)) {
      newOverwrite.delete(url);
    } else {
      newOverwrite.add(url);
      // Also ensure URL is selected
      const newSelection = new Set(selectedUrls);
      newSelection.add(url);
      setSelectedUrls(newSelection);
    }
    setOverwriteUrls(newOverwrite);
  };

  return (
    <div className="container mx-auto py-8 px-4 max-w-6xl">
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2 flex items-center gap-2">
          <Music className="w-8 h-8" />
          Create Pages from URLs
        </h1>
        <p className="text-gray-600">
          Enter Cifra Club URLs to automatically create artist and song pages
        </p>
      </div>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">Enter URLs</h2>
        <p className="mb-3 text-gray-700">
          Paste one or more Cifra Club URLs, one URL per line.
        </p>
        <Textarea
          placeholder="https://www.cifraclub.com.br/artist-name/song-name/&#10;https://www.cifraclub.com.br/another-artist/another-song/"
          value={urls}
          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
            setUrls(e.target.value)
          }
          rows={8}
          className="mb-4 font-mono text-sm"
        />
        <Button onClick={handleProcess} disabled={isProcessing || !urls.trim()}>
          {isProcessing ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Processing...
            </>
          ) : (
            "Process URLs"
          )}
        </Button>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">Sequential Logs</h2>
        <pre className="whitespace-pre-wrap font-mono text-sm leading-6">
          {logLines.length > 0
            ? logLines.join("\n")
            : "No logs yet. Process URLs to start."}
        </pre>
      </section>

      {processedUrls.length > 0 && (
        <section className="mb-8">
          <h2 className="text-2xl font-semibold mb-2">Processing Results</h2>
          {!confirmedCreationSummary ? (
            <>
              <p className="mb-3 text-gray-700">
                Review each URL result and select which pages to create.
              </p>
              <div className="space-y-6">
                {processedUrls.map((result, index) => (
                  <div key={index}>
                    <div className="font-semibold">
                      {result.artist || "Unknown Artist"} -{" "}
                      {result.song || "Unknown Song"}
                    </div>
                    <div>Status: {result.status}</div>
                    {(result.status === "success" ||
                      result.status === "exists") && (
                      <div className="mt-1">
                        <label className="inline-flex items-center gap-2">
                          <input
                            type="checkbox"
                            checked={selectedUrls.has(result.url)}
                            onChange={() => toggleSelection(result.url)}
                          />
                          Select this URL for creation
                        </label>
                      </div>
                    )}
                    <div className="text-sm">
                      <a
                        href={result.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:text-blue-600 break-all"
                      >
                        {result.url}
                        <ExternalLink className="w-3 h-3 flex-shrink-0" />
                      </a>
                    </div>

                    {result.error && <div>Error: {result.error}</div>}

                    {result.status === "success" && (
                      <div className="text-sm mt-1">
                        <div>
                          Artist: {result.artist} (
                          {result.artistExists ? "exists" : "will be created"})
                        </div>
                        {result.aliasResolved && (
                          <div>Alias mapped from: {result.originalSlug}</div>
                        )}
                        {result.suggestions &&
                          result.suggestions.length > 0 && (
                            <div>
                              Possible match: {result.suggestions.join(", ")}{" "}
                              (add alias in lib/artist-aliases.ts if needed)
                            </div>
                          )}
                        <div>
                          Song: {result.song} (
                          {result.songExists ? "exists" : "will be created"})
                        </div>
                        <div>
                          Location: /artists/{result.artistSlug}/
                          {result.songSlug}
                        </div>
                      </div>
                    )}

                    {result.status === "exists" && (
                      <div className="text-sm mt-1 space-y-1">
                        <div>
                          Song exists at:{" "}
                          {result.songPath || "(path unavailable)"}
                        </div>
                        <label className="inline-flex items-center gap-2">
                          <input
                            type="checkbox"
                            id={`overwrite-${index}`}
                            checked={overwriteUrls.has(result.url)}
                            onChange={() => toggleOverwrite(result.url)}
                          />
                          Overwrite existing song with new content
                        </label>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {(processedUrls.some(
                (r) => r.status === "success" && !r.songExists,
              ) ||
                processedUrls.some((r) => r.status === "exists")) && (
                <div className="mt-6">
                  <p>
                    Selected: {selectedUrls.size} page(s)
                    {overwriteUrls.size > 0 &&
                      ` (${overwriteUrls.size} marked for overwrite)`}
                  </p>
                  <p className="text-sm text-gray-700 mb-3">
                    Confirm creation of selected URLs in order.
                  </p>
                  <Button
                    onClick={() => void handleCreate()}
                    disabled={isCreating || selectedUrls.size === 0}
                  >
                    {isCreating ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Creating...
                      </>
                    ) : (
                      "Create Selected Pages"
                    )}
                  </Button>
                </div>
              )}
            </>
          ) : (
            <div className="space-y-2 text-sm text-gray-800">
              <p className="font-medium">Creation confirmed</p>
              <p>Selected: {confirmedCreationSummary.selectedCount} page(s)</p>
              <p>
                Overwrite enabled: {confirmedCreationSummary.overwriteCount}{" "}
                page(s)
              </p>
              <p>
                Ordered URLs: {confirmedCreationSummary.orderedUrls.length}{" "}
                total
              </p>
              {creationResults.length > 0 && (
                <p>
                  Result:{" "}
                  {creationResults.filter((result) => result.success).length}/
                  {creationResults.length} created successfully
                </p>
              )}
            </div>
          )}
        </section>
      )}

      {creationResults.length > 0 && (
        <section>
          <h2 className="text-2xl font-semibold mb-2">Creation Results</h2>
          <pre className="whitespace-pre-wrap font-mono text-sm leading-6">
            {creationResults
              .map(
                (result, index) =>
                  `${index + 1}. ${result.artist} - ${result.song} => ${result.success ? "success" : `failed (${result.error || "unknown error"})`}`,
              )
              .join("\n")}
          </pre>
        </section>
      )}
    </div>
  );
}
