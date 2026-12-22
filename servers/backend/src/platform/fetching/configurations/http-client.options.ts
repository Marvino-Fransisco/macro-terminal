import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";

export type HttpClientOptions = {
  readonly minIntervalMs?: number;
  readonly timeoutMs?: number;
  readonly retries?: number;
  readonly headers?: Readonly<Record<string, string>>;
  readonly clock?: Clock;
  readonly fetch?: (input: URL, init: RequestInit) => Promise<Response>;
  readonly sleep?: (ms: number) => Promise<void>;
};
