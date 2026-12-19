import type { Series } from "./series.entity";

export interface SeriesRepository {
  getByIdAsync(id: string, signal?: AbortSignal): Promise<Series | undefined>;
  getDueAsync(now: Date, leaseUntil: Date, limit: number, signal?: AbortSignal): Promise<Series[]>;
}
