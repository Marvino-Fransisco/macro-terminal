import { FALLBACK_PRIORITY } from "../../shared/constants/priorities";
import type { SeriesSource } from "../value-objects/series-source";

export const TREASURY_SOURCE: SeriesSource = {
  provider: "treasury",
  priority: FALLBACK_PRIORITY,
  entries: [
    { code: "YIELD_1M", providerSeriesId: "1 Mo" },
    { code: "YIELD_3M", providerSeriesId: "3 Mo" },
    { code: "YIELD_1Y", providerSeriesId: "1 Yr" },
    { code: "YIELD_2Y", providerSeriesId: "2 Yr" },
    { code: "YIELD_5Y", providerSeriesId: "5 Yr" },
    { code: "YIELD_10Y", providerSeriesId: "10 Yr" },
    { code: "YIELD_30Y", providerSeriesId: "30 Yr" },
  ],
};
