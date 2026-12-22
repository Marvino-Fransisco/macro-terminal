import {
  createProviderHttpClient,
  type ProviderHttpClient,
} from "@/platform/fetching/provider-http-client";
import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import type { MacroDataProvider } from "../../../application/common/contracts/outbound/macro-data-provider";
import { ProviderError } from "../../../application/common/errors/provider.error";
import { createPeriodRange, pointsWithin } from "../../../domain/shared/value-objects/period-range";
import { FIRST_PERIOD } from "../constants/bis";
import { bisDataResponseSchema } from "./dtos/response/bis-data.response";
import { toPoints } from "./mappers/bis-data.mapper";

export function createBisMacroDataProvider(
  baseUrl: string,
  http: ProviderHttpClient = createProviderHttpClient(),
): MacroDataProvider {
  return {
    async fetchObservationsAsync({ providerSeriesId, from, to }) {
      const [, flow, key] = /^(WS_[A-Z_]+)\/([A-Z0-9.]+)$/.exec(providerSeriesId) ?? [];
      const url = URL.parse(`${baseUrl}/data/dataflow/BIS/${flow}/1.0/${key}`);

      if (!flow || !key || !url) {
        throw new ErrorException(ProviderError.invalidSeriesId).with({
          seriesId: providerSeriesId,
        });
      }

      const range = createPeriodRange(from ?? FIRST_PERIOD, to);

      url.search = new URLSearchParams({
        startPeriod: range.from ?? FIRST_PERIOD,
        ...(range.to ? { endPeriod: range.to } : {}),
        format: "sdmx-json",
      }).toString();

      return pointsWithin(toPoints(bisDataResponseSchema.parse(await http.jsonAsync(url))), range);
    },

    async fetchSeriesMetadataAsync(id) {
      return {
        id,
        title: id,
        unit: "Percent",
        frequency: id.includes("/D.") ? "daily" : "monthly",
        seasonalAdjustment: "nsa",
        notes: "Bank for International Settlements",
        lastUpdated: null,
        releaseId: null,
      };
    },
  };
}
