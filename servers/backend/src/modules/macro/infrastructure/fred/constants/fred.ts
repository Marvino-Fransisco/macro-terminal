import type { Frequency } from "../../../domain/shared/enumerations/frequency";
import type { SeasonalAdjustment } from "../../../domain/shared/enumerations/seasonal-adjustment";

export const OBSERVATIONS_PAGE_SIZE = 100_000;
export const RELEASES_PAGE_SIZE = 1000;
export const SCHEDULE_PAGE_SIZE = 10_000;
export const RELEASE_CACHE_MS = 43_200_000;
export const RELEASE_RETRY_MS = 600_000;
export const ALL_VINTAGES = { realtime_start: "1776-07-04", realtime_end: "9999-12-31" } as const;

const WEEKLY = "weekly";

export const FRED_FREQUENCIES: ReadonlyMap<string, Frequency> = new Map<string, Frequency>(
  Object.entries({
    D: "daily",
    W: WEEKLY,
    BW: WEEKLY,
    M: "monthly",
    Q: "quarterly",
    A: "annual",
  } as const),
);
export const FRED_ADJUSTMENTS: ReadonlyMap<string, SeasonalAdjustment> = new Map<
  string,
  SeasonalAdjustment
>(Object.entries({ SA: "sa", SAAR: "saar", NSA: "nsa" } as const));
