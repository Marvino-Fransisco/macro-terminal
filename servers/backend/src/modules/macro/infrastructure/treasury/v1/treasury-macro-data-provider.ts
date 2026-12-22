import { createTimedCacheByKey } from "@/platform/caching/timed-cache-by-key";
import {
  createProviderHttpClient,
  type ProviderTextClient,
} from "@/platform/fetching/provider-http-client";
import { createSystemClock } from "@/platform/time/system-clock";
import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import type { MacroDataProvider } from "../../../application/common/contracts/outbound/macro-data-provider";
import { createPeriodRange, pointsWithin } from "../../../domain/shared/value-objects/period-range";
import type { Point } from "../../../domain/shared/value-objects/point";
import { CACHE_MS, FIRST_TREASURY_YEAR, RETRY_MS, YIELD_CURVE_TYPE } from "../constants/treasury";
import { toTreasuryPoints } from "./mappers/treasury-rates.mapper";

export function createTreasuryMacroDataProvider(
  baseUrl: string,
  http: ProviderTextClient = createProviderHttpClient(),
  clock: Clock = createSystemClock(),
): MacroDataProvider {
  const years = createTimedCacheByKey(
    async (year: number) => {
      const url = new URL(`${baseUrl}/daily-treasury-rates.csv/${year}/all`);

      url.search = new URLSearchParams({
        type: YIELD_CURVE_TYPE,
        field_tdr_date_value: String(year),
        _format: "csv",
      }).toString();

      return http.textAsync(url);
    },
    CACHE_MS,
    RETRY_MS,
    clock,
  );

  return {
    async fetchObservationsAsync({ providerSeriesId, from, to }) {
      const range = createPeriodRange(from, to);
      const lastYear = to ? Number.parseInt(to, 10) : clock.now().getUTCFullYear();
      const firstYear = from ? Number.parseInt(from, 10) : FIRST_TREASURY_YEAR;
      const points: Point[] = [];

      for (let year = Math.max(firstYear, FIRST_TREASURY_YEAR); year <= lastYear; year++) {
        points.push(...toTreasuryPoints(await years.getAsync(year), providerSeriesId));
      }

      return pointsWithin(points, range).sort((a, b) => a.periodDate.localeCompare(b.periodDate));
    },

    async fetchSeriesMetadataAsync(id) {
      return {
        id,
        title: id,
        unit: "Percent",
        frequency: "daily",
        seasonalAdjustment: "nsa",
        notes: "U.S. Treasury daily par yield curve rates",
        lastUpdated: null,
        releaseId: null,
      };
    },
  };
}
