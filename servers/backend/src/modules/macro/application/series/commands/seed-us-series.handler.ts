import type { FindCountryCriteria } from "../../common/dtos/query/find-country.criteria";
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
import type { ListIndicatorsCriteria } from "../../common/dtos/query/list-indicators.criteria";
import { US_ISO3 } from "../../../domain/shared/constants/priorities";
import { createCountryIso3 } from "@/shared-kernel/domain/value-objects/country-iso3";
import type { SeriesSource } from "../../../domain/indicators/value-objects/series-source";

export function createSeedUsSeriesHandler(
  findCountry: Query<FindCountryCriteria, Country | undefined>,
  listIndicators: Query<ListIndicatorsCriteria, Indicator[]>,
  repository: SeriesRepository,
  resolve: MacroDataProviderResolver,
  clock: Clock,
  { provider, priority, entries }: SeriesSource,
) {
  return {
    async handleAsync(signal?: AbortSignal): Promise<number> {
      const source = resolve(provider);
      const country = await findCountry.executeAsync({ iso3: createCountryIso3(US_ISO3) }, signal);

      const ids = new Map<string, string>(
        (await listIndicators.executeAsync({}, signal)).map(({ code, id }) => [code, id]),
      );

      const rows: Series[] = [];

      for (const { code, providerSeriesId } of entries) {
        const indicatorId = ids.get(code);

        if (!country || !indicatorId) {
          throw new ErrorException(IndicatorError.notSeeded).with({ indicator: code });
        }

        const metadata = await source.fetchSeriesMetadataAsync(providerSeriesId, signal);

        const input = {
          indicatorId,
          countryId: country.id,
          provider,
          providerSeriesId: metadata.id,
          priority: createPriority(priority),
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
