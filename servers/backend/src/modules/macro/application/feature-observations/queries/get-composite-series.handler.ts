import type { FindCountryCriteria } from "../../common/dtos/query/find-country.criteria";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { createCountryIso3 } from "@/shared-kernel/domain/value-objects/country-iso3";
import type { Country } from "../../../domain/countries/country.entity";
import { FeatureError } from "../../../domain/feature-observations/errors/feature.error";
import type { FeatureObservation } from "../../../domain/feature-observations/feature-observation.entity";
import { createFeatureCode } from "../../../domain/feature-observations/value-objects/feature-code";
import { createIndicatorCode } from "../../../domain/indicators/value-objects/indicator-code";
import { SeriesError } from "../../../domain/series/errors/series.error";
import type { Series } from "../../../domain/series/series.entity";
import { createPeriodRange } from "../../../domain/shared/value-objects/period-range";
import type { CountrySeriesCriteria } from "../../common/dtos/query/country-series.criteria";
import type { FeatureHistoryCriteria } from "../../common/dtos/query/feature-history.criteria";
import type { GetSeriesRequest } from "../../common/dtos/request/get-series.request";
import type { GetSeriesResponse } from "../../common/dtos/response/get-series.response";
import { toCompositeSeriesResponse } from "../../common/mappers/series.mapper";

export function createGetCompositeSeriesHandler(
  findCountry: Query<FindCountryCriteria, Country | undefined>,
  countrySeries: Query<CountrySeriesCriteria, Series[]>,
  featureHistory: Query<FeatureHistoryCriteria, FeatureObservation[]>,
) {
  return {
    async handleAsync(request: GetSeriesRequest, signal?: AbortSignal): Promise<GetSeriesResponse> {
      const iso3 = createCountryIso3(request.country);
      const indicator = createIndicatorCode(request.indicator);
      const range = createPeriodRange(request.from, request.to);

      if (request.asOf) {
        throw new ErrorException(FeatureError.pointInTimeComposite);
      }

      const country = await findCountry.executeAsync({ iso3 }, signal);

      if (!country) {
        throw new ErrorException(SeriesError.notFound);
      }

      const visible = await countrySeries.executeAsync(
        { countryId: country.id, publicOnly: true },
        signal,
      );

      const allowed = new Set(visible.map((series) => series.id));

      const stored = await featureHistory.executeAsync(
        { countryId: country.id, code: createFeatureCode(indicator), ...range },
        signal,
      );

      const points = stored.filter(
        ({ sourceSeriesIds }) =>
          sourceSeriesIds.length > 0 && sourceSeriesIds.every((id) => allowed.has(id)),
      );

      if (points.length === 0) {
        throw new ErrorException(SeriesError.notFound);
      }

      const used = new Set(points.flatMap((point) => point.sourceSeriesIds));

      return toCompositeSeriesResponse(
        iso3,
        indicator,
        visible.filter((series) => used.has(series.id)),
        points,
      );
    },
  };
}
