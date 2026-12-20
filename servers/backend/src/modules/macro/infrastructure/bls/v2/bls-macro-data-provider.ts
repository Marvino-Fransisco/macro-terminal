import {
  createProviderHttpClient,
  type ProviderHttpClient,
} from "@/platform/fetching/provider-http-client";
import { createSystemClock } from "@/platform/time/system-clock";
import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import type { MacroDataProvider } from "../../../application/common/contracts/outbound/macro-data-provider";
import type { Point } from "../../../domain/shared/value-objects/point";
import {
  BLS_OPEN,
  BLS_REGISTERED,
  BLS_UNITS,
  FIRST_YEAR,
  PRICE_INDEX_UNIT,
} from "../constants/bls";
import { createPeriodRange, pointsWithin } from "../../../domain/shared/value-objects/period-range";
import { createBlsClient } from "./bls-client";

export function createBlsMacroDataProvider(
  baseUrl: string,
  apiKey?: string,
  http: ProviderHttpClient = createProviderHttpClient(),
  clock: Clock = createSystemClock(),
): MacroDataProvider {
  const client = createBlsClient(baseUrl, apiKey, http);
  const { span, reach } = apiKey ? BLS_REGISTERED : BLS_OPEN;

  return {
    async fetchObservationsAsync({ providerSeriesId, from, to }) {
      const range = createPeriodRange(from, to);
      const lastYear = to ? Number.parseInt(to, 10) : clock.now().getUTCFullYear();

      const firstYear = Math.max(
        FIRST_YEAR,
        lastYear - reach + 1,
        from ? Number.parseInt(from, 10) : FIRST_YEAR,
      );

      const points: Point[] = [];

      for (let year = firstYear; year <= lastYear; year += span) {
        points.push(
          ...(await client.getPointsAsync(
            providerSeriesId,
            year,
            Math.min(year + span - 1, lastYear),
          )),
        );
      }

      return pointsWithin(points, range).sort((a, b) => a.periodDate.localeCompare(b.periodDate));
    },

    async fetchSeriesMetadataAsync(id) {
      return {
        id,
        title: id,
        unit: BLS_UNITS.get(id) ?? PRICE_INDEX_UNIT,
        frequency: "monthly",
        seasonalAdjustment: "sa",
        notes: "U.S. Bureau of Labor Statistics, seasonally adjusted",
        lastUpdated: null,
        releaseId: null,
      };
    },
  };
}
