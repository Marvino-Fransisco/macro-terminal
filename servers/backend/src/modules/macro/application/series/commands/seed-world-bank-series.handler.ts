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
import { WORLD_BANK_CATALOG } from "../../../domain/indicators/constants/world-bank-catalog";
import { LAST_PRIORITY } from "../../../domain/shared/constants/priorities";
import { WORLD_BANK_PROVIDER } from "../../../domain/indicators/constants/world-bank-provider";

export function createSeedWorldBankSeriesHandler(
  countries: Query<void, Country[]>,
  listIndicators: Query<ListIndicatorsCriteria, Indicator[]>,
  repository: SeriesRepository,
  resolve: MacroDataProviderResolver,
  clock: Clock,
) {
  return {
    async handleAsync(signal?: AbortSignal): Promise<number> {
      const source = resolve(WORLD_BANK_PROVIDER);
      const known = await countries.executeAsync(undefined, signal);

      const ids = new Map<string, string>(
        (await listIndicators.executeAsync({}, signal)).map(({ code, id }) => [code, id]),
      );

      const rows: Series[] = [];

      for (const [code, worldBankId, , unit] of WORLD_BANK_CATALOG) {
        const indicatorId = ids.get(code);

        if (known.length === 0 || !indicatorId) {
          throw new ErrorException(IndicatorError.notSeeded).with({ indicator: code });
        }

        const { notes, frequency, seasonalAdjustment } = await source.fetchSeriesMetadataAsync(
          worldBankId,
          signal,
        );

        const shared = {
          indicatorId,
          provider: WORLD_BANK_PROVIDER,
          priority: createPriority(LAST_PRIORITY),
          frequency,
          unit,
          seasonalAdjustment,
          methodology: notes,
        };

        rows.push(
          ...known.map((country) =>
            createSeries(
              crypto.randomUUID(),
              {
                ...shared,
                countryId: country.id,
                providerSeriesId: `${country.iso3}:${worldBankId}`,
              },
              clock.now(),
            ),
          ),
        );
      }

      await repository.addAsync(rows, signal);

      return rows.length;
    },
  };
}
