import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import type { Country } from "../../../domain/countries/country.entity";
import { IndicatorError } from "../../../domain/indicators/errors/indicator.error";
import type { Indicator } from "../../../domain/indicators/indicator.entity";
import type { SeriesRepository } from "../../../domain/series/series-repository";
import { createSeries, type Series } from "../../../domain/series/series.entity";
import { createPriority } from "../../../domain/series/value-objects/priority";
import type { MacroDataProviderResolver } from "../../common/contracts/outbound/macro-data-provider-resolver";
import type { IndicatorCriteria } from "../../common/dtos/query/indicator.criteria";
import { US_CATALOG } from "../../../domain/indicators/constants/us-catalog";
import { PREFERRED_PRIORITY, US_ISO3 } from "../../../domain/series/constants/priorities";
import { createCountryIso3, type CountryIso3 } from "@/shared-kernel/domain/value-objects/country-iso3";
import { US_PROVIDER } from "../../../domain/indicators/constants/catalog-providers";

export function createSeedUsSeriesHandler(
  countries: Query<CountryIso3, Country | undefined>,
  indicators: Query<IndicatorCriteria, Indicator[]>,
  repository: SeriesRepository,
  resolve: MacroDataProviderResolver,
  clock: Clock,
) {
  return {
    async handleAsync(signal?: AbortSignal): Promise<number> {
      const source = resolve(US_PROVIDER);
      const country = await countries.executeAsync(createCountryIso3(US_ISO3), signal);
      const ids = new Map<string, string>(
        (await indicators.executeAsync({}, signal)).map(({ code, id }) => [code, id]),
      );
      const rows: Series[] = [];
      for (const { code, fredId } of US_CATALOG) {
        const indicatorId = ids.get(code);
        if (!country || !indicatorId) {
          throw new ErrorException(IndicatorError.notSeeded).with({ indicator: code });
        }
        const metadata = await source.fetchSeriesMetadataAsync(fredId, signal);
        const input = {
          indicatorId,
          countryId: country.id,
          provider: US_PROVIDER,
          providerSeriesId: metadata.id,
          priority: createPriority(PREFERRED_PRIORITY),
          frequency: metadata.frequency,
          unit: metadata.unit,
          seasonalAdjustment: metadata.seasonalAdjustment,
          methodology: metadata.notes,
          providerLastUpdatedAt: metadata.lastUpdated,
          providerReleaseId: metadata.releaseId,
        };
        rows.push(createSeries(crypto.randomUUID(), input, clock.now()));
      }
      await repository.addAsync(rows, signal);
      return rows.length;
    },
  };
}
