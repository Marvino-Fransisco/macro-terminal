import type { FindCountryCriteria } from "../../common/dtos/query/find-country.criteria";
import type { UnitOfWork } from "@/shared-kernel/application/contracts/outbound/unit-of-work";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { createCountryIso3 } from "@/shared-kernel/domain/value-objects/country-iso3";
import type { Country } from "../../../domain/countries/country.entity";
import { SeriesError } from "../../../domain/series/errors/series.error";
import type { SeriesRepository } from "../../../domain/series/series-repository";
import { rescheduleSeries } from "../../../domain/series/series.entity";
import { canRefresh } from "../../../domain/series/value-objects/polling";
import type { RefreshSeriesResponse } from "../../common/dtos/response/refresh-series.response";

export function createRefreshSeriesHandler(
  findCountry: Query<FindCountryCriteria, Country | undefined>,
  repository: SeriesRepository,
  unitOfWork: UnitOfWork,
  clock: Clock,
) {
  return {
    async handleAsync(countryCode: string, signal?: AbortSignal): Promise<RefreshSeriesResponse> {
      const country = await findCountry.executeAsync(
        { iso3: createCountryIso3(countryCode) },
        signal,
      );

      if (!country) {
        throw new ErrorException(SeriesError.notFound);
      }

      const now = clock.now();

      return unitOfWork.runAsync(async () => {
        const series = await repository.getActiveByCountryAsync(country.id, signal);
        const refreshed = series.filter((item) => canRefresh(item.lastPolledAt, now));

        await repository.saveAsync(
          refreshed.map((item) => rescheduleSeries(item, now, now)),
          signal,
        );

        return { requested: refreshed.length, skipped: series.length - refreshed.length };
      }, signal);
    },
  };
}
