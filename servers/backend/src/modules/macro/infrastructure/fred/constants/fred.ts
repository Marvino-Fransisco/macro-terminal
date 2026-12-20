import type { Frequency } from "../../../domain/shared/enumerations/frequency";
import type { SeasonalAdjustment } from "../../../domain/shared/enumerations/seasonal-adjustment";

export const OBSERVATIONS_PAGE_SIZE = 100_000;
export const RELEASES_PAGE_SIZE = 1000;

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
