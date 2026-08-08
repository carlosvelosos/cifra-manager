"use client";

import { useEffect, useRef, useState } from "react";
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
  status?: "created" | "updated" | "unchanged";
  artistDirectoryCreated?: boolean;
  artistPageCreated?: boolean;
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
  navigationDataStatus?: "written" | "unchanged" | "skipped" | "failed";
  navigationDataMutated?: boolean;
}

interface ConfirmedCreationSummary {
  selectedCount: number;
  overwriteCount: number;
  orderedUrls: string[];
}

function createOperationId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

interface DevMonitorState {
  totalEvents: number;
  rscRequests: number;
  xhrRequests: number;
  fetchRequests: number;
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
  const devMonitorStateRef = useRef<DevMonitorState>({
    totalEvents: 0,
    rscRequests: 0,
    xhrRequests: 0,
    fetchRequests: 0,
  });
  const appendLogRef = useRef<typeof appendLog | null>(null);

  const logToConsole = (scope: string, message: string, details?: unknown) => {
    const prefix = `[create-from-urls][client][${scope}]`;
    if (details !== undefined) {
      console.log(prefix, message, details);
      return;
    }

    console.log(prefix, message);
  };

  const appendLog = (
    message: string,
    scope: string = "ui",
    details?: unknown,
  ) => {
    setLogLines((prev) => [...prev, message]);
    logToConsole(scope, message, details);
  };

  appendLogRef.current = appendLog;

  useEffect(() => {
    if (process.env.NODE_ENV !== "development") {
      return;
    }

    const originalFetch = window.fetch.bind(window);
    const originalXhrOpen = XMLHttpRequest.prototype.open;
    const originalXhrSend = XMLHttpRequest.prototype.send;
    const originalConsoleInfo = console.info.bind(console);
    const createFromUrlsCallerCounts = new Map<string, number>();

    const shouldLogMonitorEvent = () => {
      const state = devMonitorStateRef.current;
      state.totalEvents += 1;

      return state.totalEvents <= 250 || state.totalEvents % 25 === 0;
    };

    const monitorLog = (message: string, details?: unknown) => {
      const state = devMonitorStateRef.current;
      const summary = `events=${state.totalEvents} rsc=${state.rscRequests} xhr=${state.xhrRequests} fetch=${state.fetchRequests}`;
      const finalMessage = `[DEV MONITOR] ${message} | ${summary}`;

      if (shouldLogMonitorEvent()) {
        // Keep monitor output in the browser console only.
        // Writing every monitor event into React state can create noisy rerenders
        // while inspecting tight request loops.
        logToConsole("monitor", finalMessage, details);
      }
    };

    const classifyUrl = (input: string) => {
      const isRsc = input.includes("/create-from-urls?_rsc=");
      const isCreateFromUrlsRequest = input.includes("/create-from-urls");
      const isRelevant =
        isRsc ||
        input.includes("/api/process-urls") ||
        input.includes("/api/create-pages") ||
        input.includes("/_next/") ||
        isCreateFromUrlsRequest;

      return { isRsc, isRelevant, isCreateFromUrlsRequest };
    };

    const captureCallerSummary = () => {
      const stackLines = (
        new Error("create-from-urls caller trace").stack || ""
      )
        .split("\n")
        .slice(2, 8)
        .map((line) => line.trim());
      const signature = stackLines[0] || "unknown-caller";
      const previousCount = createFromUrlsCallerCounts.get(signature) || 0;
      const nextCount = previousCount + 1;
      createFromUrlsCallerCounts.set(signature, nextCount);

      return {
        signature,
        stackPreview: stackLines,
        count: nextCount,
        shouldLog: nextCount <= 3 || nextCount % 10 === 0,
      };
    };

    monitorLog(`mounted pathname=${window.location.pathname}`);

    const handleVisibilityChange = () => {
      monitorLog(`visibilitychange hidden=${document.hidden}`);
    };

    const handleFocus = () => {
      monitorLog("window focus");
    };

    const handleBlur = () => {
      monitorLog("window blur");
    };

    const handlePageShow = () => {
      monitorLog("pageshow");
    };

    const handlePageHide = () => {
      monitorLog("pagehide");
    };

    const handlePopState = () => {
      monitorLog(`popstate href=${window.location.href}`);
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("focus", handleFocus);
    window.addEventListener("blur", handleBlur);
    window.addEventListener("pageshow", handlePageShow);
    window.addEventListener("pagehide", handlePageHide);
    window.addEventListener("popstate", handlePopState);

    window.fetch = async (
      input: RequestInfo | URL,
      init?: RequestInit,
    ): Promise<Response> => {
      const rawUrl =
        typeof input === "string"
          ? input
          : input instanceof URL
            ? input.toString()
            : input.url;
      const method =
        init?.method ||
        (typeof input === "object" && "method" in input ? input.method : "GET");
      const { isRsc, isRelevant, isCreateFromUrlsRequest } =
        classifyUrl(rawUrl);
      const startedAt = performance.now();

      if (isRelevant) {
        devMonitorStateRef.current.fetchRequests += 1;
        if (isRsc) {
          devMonitorStateRef.current.rscRequests += 1;
        }
        monitorLog(`fetch:start method=${method} url=${rawUrl}`);

        if (isCreateFromUrlsRequest) {
          const caller = captureCallerSummary();
          if (caller.shouldLog) {
            monitorLog(
              `fetch:caller method=${method} url=${rawUrl} isRsc=${isRsc ? "yes" : "no"} signatureCount=${caller.count}`,
              {
                signature: caller.signature,
                stackPreview: caller.stackPreview,
              },
            );
          }
        }
      }

      const response = await originalFetch(input, init);

      if (isRelevant) {
        const elapsed = Math.round(performance.now() - startedAt);
        monitorLog(
          `fetch:done method=${method} status=${response.status} elapsedMs=${elapsed} url=${rawUrl}`,
        );
      }

      return response;
    };

    XMLHttpRequest.prototype.open = function (
      this: XMLHttpRequest & { __cfuMethod?: string; __cfuUrl?: string },
      method: string,
      url: string | URL,
      async?: boolean,
      username?: string | null,
      password?: string | null,
    ) {
      this.__cfuMethod = method;
      this.__cfuUrl = url.toString();

      return originalXhrOpen.call(
        this,
        method,
        url,
        async ?? true,
        username ?? null,
        password ?? null,
      );
    };

    XMLHttpRequest.prototype.send = function (
      this: XMLHttpRequest & {
        __cfuMethod?: string;
        __cfuUrl?: string;
        __cfuStartedAt?: number;
      },
      body?: Document | XMLHttpRequestBodyInit | null,
    ) {
      const method = this.__cfuMethod || "GET";
      const url = this.__cfuUrl || "unknown";
      const { isRsc, isRelevant, isCreateFromUrlsRequest } = classifyUrl(url);

      if (isRelevant) {
        this.__cfuStartedAt = performance.now();
        devMonitorStateRef.current.xhrRequests += 1;
        if (isRsc) {
          devMonitorStateRef.current.rscRequests += 1;
        }
        monitorLog(
          `xhr:start method=${method} url=${url}${body ? ` bodyType=${typeof body}` : ""}`,
        );

        if (isCreateFromUrlsRequest) {
          const caller = captureCallerSummary();
          if (caller.shouldLog) {
            monitorLog(
              `xhr:caller method=${method} url=${url} isRsc=${isRsc ? "yes" : "no"} signatureCount=${caller.count}`,
              {
                signature: caller.signature,
                stackPreview: caller.stackPreview,
              },
            );
          }
        }

        this.addEventListener(
          "loadend",
          () => {
            const elapsed = this.__cfuStartedAt
              ? Math.round(performance.now() - this.__cfuStartedAt)
              : -1;
            monitorLog(
              `xhr:done method=${method} status=${this.status} elapsedMs=${elapsed} url=${url}`,
            );
          },
          { once: true },
        );
      }

      return originalXhrSend.call(this, body);
    };

    console.info = (...args: unknown[]) => {
      const firstArg = args[0];
      if (typeof firstArg === "string" && firstArg.includes("[Fast Refresh]")) {
        monitorLog(`console.info ${firstArg}`);
      }

      originalConsoleInfo(...args);
    };

    return () => {
      window.fetch = originalFetch;
      XMLHttpRequest.prototype.open = originalXhrOpen;
      XMLHttpRequest.prototype.send = originalXhrSend;
      console.info = originalConsoleInfo;
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("focus", handleFocus);
      window.removeEventListener("blur", handleBlur);
      window.removeEventListener("pageshow", handlePageShow);
      window.removeEventListener("pagehide", handlePageHide);
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  const consumeNdjsonStream = async <T,>(
    response: Response,
    scope: string,
  ): Promise<T | null> => {
    if (!response.body) {
      throw new Error("No response stream available");
    }

    logToConsole(
      `${scope}:stream`,
      `Open NDJSON stream status=${response.status}`,
    );

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    let doneData: T | null = null;
    let eventCount = 0;

    while (true) {
      const { value, done } = await reader.read();
      if (done) {
        break;
      }

      logToConsole(
        `${scope}:stream`,
        `Received stream chunk bytes=${value?.length || 0}`,
      );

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
            appendLog(
              `STREAM: ignored malformed event -> ${rawLine}`,
              `${scope}:stream`,
            );
          }

          if (event) {
            eventCount += 1;
            logToConsole(
              `${scope}:stream:event`,
              `Parsed stream event type=${event.type}`,
              event,
            );

            if (event.type === "log" && event.message) {
              appendLog(event.message, `${scope}:stream:log`, event.data);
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
        eventCount += 1;
        logToConsole(
          `${scope}:stream:event`,
          `Parsed trailing stream event type=${event.type}`,
          event,
        );
        if (event.type === "log" && event.message) {
          appendLog(event.message, `${scope}:stream:log`, event.data);
        }
        if (event.type === "error") {
          appendLog(`ERROR: ${event.message || "Unknown stream error"}`);
        }
        if (event.type === "done") {
          doneData = (event.data as T) || null;
        }
      } catch {
        appendLog(
          `STREAM: ignored trailing malformed event -> ${remaining}`,
          `${scope}:stream`,
        );
      }
    }

    logToConsole(
      `${scope}:stream`,
      `Closed NDJSON stream events=${eventCount} doneData=${doneData ? "present" : "missing"}`,
    );

    return doneData;
  };

  const handleProcess = async () => {
    const operationId = createOperationId("process");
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

      appendLog(`PROCESS OPERATION_ID: ${operationId}`, "process", {
        operationId,
        urlCount: urlList.length,
      });
      appendLog(`INPUT URLS: ${urlList.length}`);
      urlList.forEach((url, index) => {
        appendLog(`INPUT ${index + 1}/${urlList.length}: ${url}`);
      });
      appendLog("PROCESS: start");

      const response = await fetch("/api/process-urls", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-create-from-urls-operation-id": operationId,
        },
        body: JSON.stringify({ urls: urlList }),
      });

      appendLog(
        `PROCESS RESPONSE: status=${response.status} ok=${response.ok}`,
        "process",
      );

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

      const doneData = await consumeNdjsonStream<ProcessDoneData>(
        response,
        `process:${operationId}`,
      );
      const results = doneData?.results || [];
      setProcessedUrls(results);

      logToConsole("process", "Process request completed", {
        operationId,
        resultCount: results.length,
        successCount: results.filter((result) => result.status === "success")
          .length,
        existsCount: results.filter((result) => result.status === "exists")
          .length,
        errorCount: results.filter((result) => result.status === "error")
          .length,
      });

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
    if (isCreating) {
      logToConsole(
        "create",
        "Create request ignored because one is already running",
      );
      return;
    }

    const operationId = createOperationId("create");

    const selectedPages = processedUrls.filter(
      (url) =>
        (url.status === "success" || url.status === "exists") &&
        selectedUrls.has(url.url),
    );

    const dedupedPagesByTarget = new Map<string, ProcessedUrl>();
    selectedPages.forEach((page) => {
      const key = `${page.artistSlug}/${page.songSlug}`;
      const existing = dedupedPagesByTarget.get(key);
      if (!existing) {
        dedupedPagesByTarget.set(key, page);
        return;
      }

      const existingOverwrite = overwriteUrls.has(existing.url);
      const incomingOverwrite = overwriteUrls.has(page.url);

      // Keep the latest selected row, preserving overwrite=true if either duplicate requested it.
      if (incomingOverwrite || !existingOverwrite) {
        dedupedPagesByTarget.set(key, page);
      }
    });

    const pagesToCreate = [...dedupedPagesByTarget.values()];
    const duplicateCount = selectedPages.length - pagesToCreate.length;

    if (pagesToCreate.length === 0) {
      alert("Please select at least one URL to create pages from");
      return;
    }

    if (duplicateCount > 0) {
      appendLog(
        `CREATE DEDUPE: removed ${duplicateCount} duplicate page target(s) before submit`,
        "create",
        { duplicateCount },
      );
    }

    appendLog(`CREATE OPERATION_ID: ${operationId}`, "create", {
      operationId,
      selectedCount: selectedPages.length,
      dedupedCount: pagesToCreate.length,
      duplicateCount,
    });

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
        headers: {
          "Content-Type": "application/json",
          "x-create-from-urls-operation-id": operationId,
        },
        body: JSON.stringify({ pages }),
      });

      appendLog(
        `CREATE RESPONSE: status=${response.status} ok=${response.ok}`,
        "create",
      );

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

      const doneData = await consumeNdjsonStream<CreateDoneData>(
        response,
        `create:${operationId}`,
      );
      const results = doneData?.results || [];
      setCreationResults(results);
      appendLog(`CREATE: done results=${results.length}`);

      logToConsole("create", "Create request completed", {
        operationId,
        resultCount: results.length,
        createdCount: results.filter((result) => result.status === "created")
          .length,
        updatedCount: results.filter((result) => result.status === "updated")
          .length,
        unchangedCount: results.filter(
          (result) => result.status === "unchanged",
        ).length,
        failedCount: results.filter((result) => !result.success).length,
        navigationDataStatus: doneData?.navigationDataStatus,
      });

      const createdCount = results.filter((r) => r.status === "created").length;
      const updatedCount = results.filter((r) => r.status === "updated").length;
      const unchangedCount = results.filter(
        (r) => r.status === "unchanged",
      ).length;
      appendLog(
        `CREATE STATUS: created=${createdCount} updated=${updatedCount} unchanged=${unchangedCount}`,
      );

      const navigationStatus = doneData?.navigationDataStatus;
      if (navigationStatus === "written") {
        appendLog("REGEN: navigation data written");
      } else if (navigationStatus === "unchanged") {
        appendLog("REGEN: navigation data already current (unchanged)");
      } else if (navigationStatus === "skipped") {
        appendLog("REGEN: skipped (no successful page mutation)");
      } else if (navigationStatus === "failed") {
        appendLog(
          `REGEN: failed ${doneData?.dataRegenError ? `error=${doneData.dataRegenError}` : ""}`,
        );
      } else if (doneData?.dataRegenerated) {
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

      if (navigationStatus === "written") {
        appendLog("SUMMARY: Navigation data was updated");
        appendLog(
          "SUMMARY: IMPORTANT: Please refresh the page to see the updated song list in artist pages",
        );
      } else if (navigationStatus === "unchanged") {
        appendLog("SUMMARY: Navigation data was already current");
      } else if (navigationStatus === "skipped") {
        appendLog(
          "SUMMARY: Navigation regeneration skipped (no changes applied)",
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
    logToConsole("selection", `Toggle selection url=${url}`, {
      selectedAfter: newSelection.size,
    });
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
    logToConsole("selection", `Toggle overwrite url=${url}`, {
      overwriteAfter: newOverwrite.size,
    });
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
                  `${index + 1}. ${result.artist} - ${result.song} => ${result.success ? `success${result.status ? ` (${result.status})` : ""}` : `failed (${result.error || "unknown error"})`}`,
              )
              .join("\n")}
          </pre>
        </section>
      )}
    </div>
  );
}
