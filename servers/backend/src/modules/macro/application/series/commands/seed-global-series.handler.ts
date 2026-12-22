import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import type { Country } from "../../../domain/countries/country.entity";
import { GLOBAL_CATALOG } from "../../../domain/indicators/constants/global-catalog";
import { globalSeriesId } from "../../../domain/indicators/value-objects/global-series";
import { IndicatorError } from "../../../domain/indicators/errors/indicator.error";
import type { Indicator } from "../../../domain/indicators/indicator.entity";
import type { SeriesRepository } from "../../../domain/series/series-repository";
import { createSeries, type Series } from "../../../domain/series/series.entity";
import { createPriority } from "../../../domain/series/value-objects/priority";
import { PREFERRED_PRIORITY } from "../../../domain/shared/constants/priorities";
import type { Provider } from "../../../domain/shared/enumerations/provider";
import type { MacroDataProviderResolver } from "../../common/contracts/outbound/macro-data-provider-resolver";
import type { ListIndicatorsCriteria } from "../../common/dtos/query/list-indicators.criteria";

export function createSeedGlobalSeriesHandler(
  countries: Query<void, Country[]>,
  listIndicators: Query<ListIndicatorsCriteria, Indicator[]>,
  repository: SeriesRepository,
  resolve: MacroDataProviderResolver,
  clock: Clock,
  provider: Provider,
) {
  return {
    async handleAsync(signal?: AbortSignal): Promise<number> {
      resolve(provider);

      const known = await countries.executeAsync(undefined, signal);

      const ids = new Map<string, string>(
        (await listIndicators.executeAsync({}, signal)).map(({ code, id }) => [code, id]),
      );

      const rows: Series[] = [];

      for (const entry of GLOBAL_CATALOG.filter((item) => item.provider === provider)) {
        const { code, frequency, unit, methodology } = entry;
        const indicatorId = ids.get(code);

        if (known.length === 0 || !indicatorId) {
          throw new ErrorException(IndicatorError.notSeeded).with({ indicator: code });
        }

        const shared = {
          indicatorId,
          provider,
          frequency,
          unit,
          methodology,
          priority: createPriority(PREFERRED_PRIORITY),
          seasonalAdjustment: "unknown" as const,
        };

        rows.push(
          ...known.flatMap(({ id: countryId, iso2 }) => {
            const providerSeriesId = globalSeriesId(entry, iso2);
            const input = providerSeriesId && { ...shared, countryId, providerSeriesId };

            return input ? [createSeries(crypto.randomUUID(), input, clock.now())] : [];
          }),
        );
      }

      await repository.addAsync(rows, signal);

      return rows.length;
    },
  };
}
