import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import type { CountryIso3 } from "@/shared-kernel/domain/value-objects/country-iso3";
import type { Country } from "../../../domain/countries/country.entity";
import type { Indicator } from "../../../domain/indicators/indicator.entity";
import {
  createIndicatorCode,
  type IndicatorCode,
} from "../../../domain/indicators/value-objects/indicator-code";
import { SeriesError } from "../../../domain/series/errors/series.error";
import {
  createComparedCountries,
  requireComparable,
} from "../../../domain/series/value-objects/comparison";
import { createPeriodRange } from "../../../domain/shared/value-objects/period-range";
import type { HistoryCriteria } from "../../common/dtos/query/history.criteria";
import type { CompareSeriesRequest } from "../../common/dtos/request/compare-series.request";
import type { CompareResponse } from "../../common/dtos/response/compare.response";
import type { SeriesHistoryModel } from "../../common/dtos/result/series-history.model";
import { toCompareResponse } from "../../common/mappers/series.mapper";

export function createCompareSeriesHandler(
  countries: Query<CountryIso3, Country | undefined>,
  indicators: Query<IndicatorCode, Indicator | undefined>,
  histories: Query<HistoryCriteria, SeriesHistoryModel | undefined>,
) {
  return {
    async handleAsync(
      request: CompareSeriesRequest,
      signal?: AbortSignal,
    ): Promise<CompareResponse> {
      const range = createPeriodRange(request.from, request.to);
      const code = createIndicatorCode(request.indicator);
      const codes = createComparedCountries(request.countries);
      const indicator = await indicators.executeAsync(code, signal);

      const found = (
        await Promise.all(codes.map((iso3) => countries.executeAsync(iso3, signal)))
      ).filter((country) => country !== undefined);

      if (!indicator || found.length < codes.length) {
        throw new ErrorException(SeriesError.notComparable);
      }

      const loaded = await Promise.all(
        found.map((country) =>
          histories.executeAsync(
            { countryId: country.id, indicatorId: indicator.id, publicOnly: true, ...range },
            signal,
          ),
        ),
      );

      const available = loaded.filter((history) => history !== undefined);

      if (available.length < codes.length) {
        throw new ErrorException(SeriesError.notComparable);
      }

      requireComparable(available.map((history) => history.series));

      return toCompareResponse(code, codes, available);
    },
  };
}
