import type { Provider } from "../shared/enumerations/provider";
import type { Series } from "./series.entity";

export interface SeriesRepository {
  getByIdAsync(id: string, signal?: AbortSignal): Promise<Series | undefined>;
  getDueAsync(
    now: Date,
    leaseUntil: Date,
    limit: number,
    provider?: Provider,
    signal?: AbortSignal,
  ): Promise<Series[]>;
  getActiveByCountryAsync(countryId: string, signal?: AbortSignal): Promise<Series[]>;
  getByReleasesAsync(
    provider: Provider,
    releaseIds: readonly string[],
    signal?: AbortSignal,
  ): Promise<Series[]>;
  saveAsync(series: readonly Series[], signal?: AbortSignal): Promise<void>;
  addAsync(series: readonly Series[], signal?: AbortSignal): Promise<void>;
}
