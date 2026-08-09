import { NextRequest, NextResponse } from "next/server";
import { createPages } from "@/lib/create-from-urls/create-service";
import type { CreatePageRequest, Log } from "@/lib/create-from-urls/contracts";
import { createFileSystemPageRepository } from "@/lib/create-from-urls/filesystem-repository";
import { createArtistsDataGenerator } from "@/lib/create-from-urls/navigation-generator";

interface LogEvent { type: "log" | "done" | "error"; message?: string; data?: unknown; }
let createPagesInFlight = false;

function createOperationId(prefix: string): string { return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`; }
function getOperationId(request: NextRequest, prefix: string): string { return request.headers.get("x-create-from-urls-operation-id")?.trim() || createOperationId(prefix); }
function createServerLogger(scope: string, operationId: string): Log {
  return (message, details) => console.log(`[create-from-urls][server][${scope}][${operationId}]`, message, details ?? "");
}
function createLogStream(handler: (send: (event: LogEvent) => void) => Promise<void>, onClose?: () => void): NextResponse {
  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const send = (event: LogEvent) => controller.enqueue(encoder.encode(`${JSON.stringify(event)}\n`));
      try { await handler(send); }
      catch (error) { send({ type: "error", message: error instanceof Error ? error.message : "Unexpected stream error" }); }
      finally { controller.close(); onClose?.(); }
    },
  });
  return new NextResponse(stream, { headers: { "Content-Type": "application/x-ndjson; charset=utf-8", "Cache-Control": "no-cache, no-transform", Connection: "keep-alive" } });
}

function isCreatePageRequest(value: unknown): value is CreatePageRequest {
  if (!value || typeof value !== "object") return false;
  const page = value as Record<string, unknown>;
  return ["artist", "artistSlug", "song", "songSlug", "content", "url"].every((key) => typeof page[key] === "string" && Boolean(page[key]))
    && (page.overwrite === undefined || typeof page.overwrite === "boolean");
}

export async function POST(request: NextRequest) {
  const operationId = getOperationId(request, "create");
  const serverLog = createServerLogger("create-pages", operationId);
  if (createPagesInFlight) return NextResponse.json({ error: "A create-pages operation is already running. Please wait for it to finish." }, { status: 429 });
  createPagesInFlight = true;
  let streamStarted = false;
  const release = () => { createPagesInFlight = false; serverLog("Release in-flight lock"); };
  try {
    const body = await request.json() as { pages?: unknown };
    if (!Array.isArray(body.pages) || body.pages.length === 0 || !body.pages.every(isCreatePageRequest)) {
      release();
      return NextResponse.json({ error: "Please provide an array of pages to create" }, { status: 400 });
    }
    streamStarted = true;
    return createLogStream(async (send) => {
      const log: Log = (message, details) => { serverLog(message, details); send({ type: "log", message }); };
      const repository = createFileSystemPageRepository();
      const outcome = await createPages(body.pages as CreatePageRequest[], { repository, navigation: createArtistsDataGenerator() }, log);
      send({ type: "done", data: {
        results: outcome.results,
        dataRegenerated: outcome.navigationDataStatus === "written" || outcome.navigationDataStatus === "unchanged",
        dataRegenError: outcome.dataRegenError,
        navigationDataStatus: outcome.navigationDataStatus,
        navigationDataMutated: outcome.navigationDataMutated,
      } });
    }, release);
  } catch (error) {
    serverLog("Request failed", error);
    if (!streamStarted) release();
    return NextResponse.json({ error: "Failed to create pages" }, { status: 500 });
  }
}
