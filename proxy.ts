import { NextRequest, NextResponse } from "next/server";

let createFromUrlsRequestCounter = 0;

function classifyCreateFromUrlsRequest(request: NextRequest): {
  kind: "document-nav" | "prefetch" | "rsc-flight" | "self-fetch" | "other";
  reason: string;
} {
  const nextUrl = request.nextUrl;
  const isRsc = nextUrl.searchParams.has("_rsc");
  const purposeHeader = request.headers.get("purpose")?.toLowerCase() || "";
  const secPurposeHeader =
    request.headers.get("sec-purpose")?.toLowerCase() || "";
  const nextRouterPrefetchHeader =
    request.headers.get("next-router-prefetch") || "";
  const secFetchDest = request.headers.get("sec-fetch-dest") || "";
  const secFetchMode = request.headers.get("sec-fetch-mode") || "";
  const secFetchSite = request.headers.get("sec-fetch-site") || "";
  const referer = request.headers.get("referer") || "";

  if (isRsc) {
    return { kind: "rsc-flight", reason: "query_has__rsc" };
  }

  if (
    purposeHeader.includes("prefetch") ||
    secPurposeHeader.includes("prefetch") ||
    nextRouterPrefetchHeader === "1"
  ) {
    return { kind: "prefetch", reason: "prefetch_headers" };
  }

  if (secFetchDest === "document") {
    return { kind: "document-nav", reason: "sec_fetch_dest_document" };
  }

  if (
    secFetchMode === "cors" &&
    secFetchDest === "empty" &&
    secFetchSite === "same-origin" &&
    referer.includes("/create-from-urls")
  ) {
    return {
      kind: "self-fetch",
      reason: "same_origin_cors_empty_with_create_from_urls_referer",
    };
  }

  return { kind: "other", reason: "no_specific_signal" };
}

export function proxy(request: NextRequest) {
  if (process.env.NODE_ENV !== "development") {
    return NextResponse.next();
  }

  const pathname = request.nextUrl.pathname;
  if (pathname !== "/create-from-urls") {
    return NextResponse.next();
  }

  createFromUrlsRequestCounter += 1;
  const id = createFromUrlsRequestCounter;
  const classification = classifyCreateFromUrlsRequest(request);

  const logDetails = {
    id,
    method: request.method,
    path: pathname,
    search: request.nextUrl.search,
    kind: classification.kind,
    reason: classification.reason,
    referer: request.headers.get("referer") || "",
    secFetchMode: request.headers.get("sec-fetch-mode") || "",
    secFetchDest: request.headers.get("sec-fetch-dest") || "",
    secFetchSite: request.headers.get("sec-fetch-site") || "",
    purpose: request.headers.get("purpose") || "",
    secPurpose: request.headers.get("sec-purpose") || "",
    nextRouterPrefetch: request.headers.get("next-router-prefetch") || "",
    userAgent: request.headers.get("user-agent") || "",
  };

  console.log("[create-from-urls][server][request-monitor]", logDetails);

  return NextResponse.next();
}

export const config = {
  matcher: ["/create-from-urls"],
};
