import { NextRequest, NextResponse } from "next/server";
import { createFileSystemPageRepository } from "@/lib/create-from-urls/filesystem-repository";
import { createCifraClubFetcher } from "@/lib/create-from-urls/remote-fetcher";
import { normalizeUrls, processUrls } from "@/lib/create-from-urls/process-service";
import type { Log } from "@/lib/create-from-urls/contracts";

interface LogEvent { type: "log" | "done" | "error"; message?: string; data?: unknown; }

function createOperationId(prefix: string): string { return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`; }
function getOperationId(request: NextRequest, prefix: string): string { return request.headers.get("x-create-from-urls-operation-id")?.trim() || createOperationId(prefix); }
function createServerLogger(scope: string, operationId: string): Log {
  return (message, details) => console.log(`[create-from-urls][server][${scope}][${operationId}]`, message, details ?? "");
}

function createLogStream(handler: (send: (event: LogEvent) => void) => Promise<void>): NextResponse {
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const send = (event: LogEvent) => controller.enqueue(encoder.encode(`${JSON.stringify(event)}\n`));
      try { await handler(send); }
      catch (error) { send({ type: "error", message: error instanceof Error ? error.message : "Unexpected stream error" }); }
      finally { controller.close(); }
    },
  });
  return new NextResponse(stream, { headers: { "Content-Type": "application/x-ndjson; charset=utf-8", "Cache-Control": "no-cache, no-transform", Connection: "keep-alive" } });
}

export async function POST(request: NextRequest) {
  const operationId = getOperationId(request, "process");
  const serverLog = createServerLogger("process-urls", operationId);
  try {
    const body = await request.json() as { urls?: unknown };
    const urls = normalizeUrls(body.urls);
    if (!urls) return NextResponse.json({ error: "Please provide an array of URLs" }, { status: 400 });
    const repository = createFileSystemPageRepository();
    const fetchHtml = createCifraClubFetcher();
    return createLogStream(async (send) => {
      const log: Log = (message, details) => { serverLog(message, details); send({ type: "log", message }); };
      log(`PROCESS START: ${urls.length} URL(s) queued`, { normalizedUrls: urls });
      urls.forEach((url, index) => log(`INPUT ${index + 1}/${urls.length}: ${url}`));
      const results = await processUrls(urls, { fetchHtml, repository }, log);
      log(`PROCESS COMPLETE: results=${results.length}`);
      send({ type: "done", data: { results } });
    });
  } catch (error) {
    serverLog("Request failed", error);
    return NextResponse.json({ error: "Failed to process URLs" }, { status: 500 });
  }
}
