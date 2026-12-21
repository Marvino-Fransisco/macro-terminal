import { request } from "./client";
import type { MetricHistory } from "./types";

export function getMetricHistory(code: string, from?: string) {
  const query = new URLSearchParams({ code, ...(from ? { from } : {}) });

  return request<MetricHistory>(`/history?${query.toString()}`);
}
