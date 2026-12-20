import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import {
  createProviderHttpClient,
  type ProviderHttpClient,
} from "@/platform/fetching/provider-http-client";
import { createSystemClock } from "@/platform/time/system-clock";
import type { CountrySource } from "../../../application/common/contracts/outbound/country-source";
import type { MacroDataProvider } from "../../../application/common/contracts/outbound/macro-data-provider";
import { ProviderError } from "../../../application/common/errors/provider.error";
import { ISO_YEAR_LENGTH } from "../../../domain/shared/constants/time";
import { FIRST_YEAR } from "../constants/world-bank";
import { worldBankIndicatorResponseSchema } from "./dtos/response/world-bank-indicator.response";
import { toAnnualPoints, toProviderCountry } from "./mappers/world-bank.mapper";
import { createWorldBankClient } from "./world-bank-client";
import { createWorldBankObservationCache } from "./world-bank-observation-cache";

export function createWorldBankMacroDataProvider(
  baseUrl: string,
  http: ProviderHttpClient = createProviderHttpClient(),
  clock: Clock = createSystemClock(),
): MacroDataProvider & CountrySource {
  const client = createWorldBankClient(baseUrl, http);
  const cache = createWorldBankObservationCache(client, clock);

  return {
    async fetchCountriesAsync() {
      return (await client.listAsync("country")).map(toProviderCountry);
    },

    async fetchSeriesMetadataAsync(id) {
      const indicator = id.includes(":") ? id.split(":")[1]! : id;
      const [row] = await client.listAsync(`indicator/${encodeURIComponent(indicator)}`);
      const metadata = worldBankIndicatorResponseSchema.parse(row);

      if (metadata.id !== indicator) {
        throw new ErrorException(ProviderError.missingMetadata).with({ indicator });
      }

      return {
        id,
        title: metadata.name,
        unit: metadata.unit || "provider-defined",
        frequency: "annual",
        seasonalAdjustment: "nsa",
        notes: metadata.sourceNote ?? "",
        lastUpdated: null,
        releaseId: null,
      };
    },

    async fetchObservationsAsync({ providerSeriesId, from, to }) {
      const [, country, indicator] = /^([A-Z]{3}):([^:]+)$/.exec(providerSeriesId) ?? [];

      if (!country || !indicator) {
        throw new ErrorException(ProviderError.invalidSeriesId).with({
          seriesId: providerSeriesId,
        });
      }

      const years = `${from?.slice(0, ISO_YEAR_LENGTH) ?? FIRST_YEAR}:${to?.slice(0, ISO_YEAR_LENGTH) ?? clock.now().getUTCFullYear()}`;
      const rows = await cache.getAsync(indicator, years);

      return rows
        .filter((row) => row.countryiso3code === country)
        .flatMap(toAnnualPoints)
        .filter(({ periodDate }) => (!from || periodDate >= from) && (!to || periodDate <= to))
        .sort((a, b) => a.periodDate.localeCompare(b.periodDate));
    },
  };
}
