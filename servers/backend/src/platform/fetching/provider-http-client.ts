import { createSystemClock } from "../time/system-clock";
import type { HttpClientOptions } from "./configurations/http-client.options";
import {
  BACKOFF_BASE,
  DEFAULT_INTERVAL_MS,
  DEFAULT_RETRIES,
  DEFAULT_TIMEOUT_MS,
  MAX_RETRY_AFTER_MS,
  REQUEST_HEADERS,
  SECOND_MS,
  SERVER_ERROR,
  TOO_MANY_REQUESTS,
} from "./constants/http-client";

const waitAsync = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

const isRetryable = (response: Response | undefined) =>
  !response || response.status === TOO_MANY_REQUESTS || response.status >= SERVER_ERROR;

function retryAfterMs(response: Response | undefined, now: number): number {
  const header = response?.headers.get("retry-after");

  if (!header) {
    return 0;
  }

  const delay = /^\d+$/.test(header) ? Number(header) * SECOND_MS : Date.parse(header) - now;

  return Number.isFinite(delay) ? Math.min(delay, MAX_RETRY_AFTER_MS) : 0;
}

async function readJsonAsync(response: Response, host: string): Promise<unknown> {
  try {
    return await response.json();
  } catch {
    throw new Error(`Provider returned invalid JSON: ${host}`);
  }
}

export function createProviderHttpClient(options: HttpClientOptions = {}) {
  const request = options.fetch ?? fetch;
  const sleepAsync = options.sleep ?? waitAsync;
  const clock = options.clock ?? createSystemClock();
  const interval = options.minIntervalMs ?? DEFAULT_INTERVAL_MS;
  const retries = options.retries ?? DEFAULT_RETRIES;
  const currentMs = () => clock.now().getTime();
  let tail: Promise<unknown> = Promise.resolve();
  let lastRequest = 0;

  async function sendAsync(url: URL): Promise<Response | undefined> {
    await sleepAsync(Math.max(0, lastRequest + interval - currentMs()));
    lastRequest = currentMs();

    try {
      return await request(url, {
        headers: REQUEST_HEADERS,
        signal: AbortSignal.timeout(options.timeoutMs ?? DEFAULT_TIMEOUT_MS),
      });
    } catch {
      return undefined;
    }
  }

  async function sendWithRetriesAsync(url: URL, attempt = 0): Promise<unknown> {
    const response = await sendAsync(url);

    if (response?.ok) {
      return readJsonAsync(response, url.hostname);
    }

    await response?.body?.cancel();

    if (!isRetryable(response) || attempt >= retries) {
      throw new Error(
        response
          ? `Provider HTTP ${response.status}: ${url.hostname}`
          : `Provider transport failed: ${url.hostname}`,
      );
    }

    await sleepAsync(
      Math.max(SECOND_MS * BACKOFF_BASE ** attempt, retryAfterMs(response, currentMs())),
    );

    return sendWithRetriesAsync(url, attempt + 1);
  }

  return {
    async jsonAsync(url: URL): Promise<unknown> {
      const operation = tail.then(() => sendWithRetriesAsync(url));

      tail = operation.catch(() => undefined);

      return operation;
    },
  };
}

export type ProviderHttpClient = ReturnType<typeof createProviderHttpClient>;

export function parseProviderNumber(value: string | number | null | undefined): number | undefined {
  const text = String(value ?? "").trim();

  if (text === "" || text === ".") {
    return undefined;
  }

  const number = Number(text);

  if (!Number.isFinite(number)) {
    throw new Error("Provider value is not finite");
  }

  return number;
}
