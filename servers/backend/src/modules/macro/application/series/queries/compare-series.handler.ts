import type { FindIndicatorCriteria } from "../../common/dtos/query/find-indicator.criteria";
import type { FindCountryCriteria } from "../../common/dtos/query/find-country.criteria";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import type { Country } from "../../../domain/countries/country.entity";
import type { Indicator } from "../../../domain/indicators/indicator.entity";
import { createIndicatorCode } from "../../../domain/indicators/value-objects/indicator-code";
import { SeriesError } from "../../../domain/series/errors/series.error";
import {
  createComparedCountries,
  requireComparable,
} from "../../../domain/series/value-objects/comparison";
import { createPeriodRange } from "../../../domain/shared/value-objects/period-range";
import type { SeriesHistoryCriteria } from "../../common/dtos/query/series-history.criteria";
import type { CompareSeriesRequest } from "../../common/dtos/request/compare-series.request";
import type { CompareResponse } from "../../common/dtos/response/compare.response";
import type { SeriesHistoryModel } from "../../common/dtos/result/series-history.model";
import { toCompareResponse } from "../../common/mappers/series.mapper";

export function createCompareSeriesHandler(
  findCountry: Query<FindCountryCriteria, Country | undefined>,
  findIndicator: Query<FindIndicatorCriteria, Indicator | undefined>,
  seriesHistory: Query<SeriesHistoryCriteria, SeriesHistoryModel | undefined>,
) {
  return {
    async handleAsync(
      request: CompareSeriesRequest,
      signal?: AbortSignal,
    ): Promise<CompareResponse> {
      const range = createPeriodRange(request.from, request.to);
      const code = createIndicatorCode(request.indicator);
      const codes = createComparedCountries(request.countries);
      const indicator = await findIndicator.executeAsync({ code }, signal);

      const found = (
        await Promise.all(codes.map((iso3) => findCountry.executeAsync({ iso3 }, signal)))
      ).filter((country) => country !== undefined);

      if (!indicator || found.length < codes.length) {
        throw new ErrorException(SeriesError.notComparable);
      }

      const loaded = await Promise.all(
        found.map((country) =>
          seriesHistory.executeAsync(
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
