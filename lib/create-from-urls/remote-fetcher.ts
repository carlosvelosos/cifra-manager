const DEFAULT_TIMEOUT_MS = 15_000;
const DEFAULT_MAX_BODY_BYTES = 2_000_000;

export interface RemoteFetcherOptions {
  fetchImpl?: typeof fetch;
  timeoutMs?: number;
  maxBodyBytes?: number;
}

export function createCifraClubFetcher(options: RemoteFetcherOptions = {}) {
  const fetchImpl = options.fetchImpl ?? fetch;
  const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
  const maxBodyBytes = options.maxBodyBytes ?? DEFAULT_MAX_BODY_BYTES;
  return async (url: string): Promise<string> => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetchImpl(url, {
        signal: controller.signal,
        headers: {
          "User-Agent": "Mozilla/5.0 (compatible; CifraManager/1.0)",
          Accept: "text/html,application/xhtml+xml",
          "Accept-Language": "pt-BR,pt;q=0.9,en;q=0.8",
        },
      });
      if (!response.ok) throw new Error(`Failed to fetch URL. Status code: ${response.status}`);
      const body = await response.text();
      if (Buffer.byteLength(body, "utf8") > maxBodyBytes) throw new Error(`Failed to fetch URL: response exceeds ${maxBodyBytes} bytes`);
      return body;
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") throw new Error("Failed to fetch URL: request timed out");
      throw error;
    } finally { clearTimeout(timeout); }
  };
}
