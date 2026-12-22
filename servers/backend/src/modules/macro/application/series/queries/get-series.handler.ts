import type { VintagesCriteria } from "../../common/dtos/query/vintages.criteria";
import type { FindIndicatorCriteria } from "../../common/dtos/query/find-indicator.criteria";
import type { FindCountryCriteria } from "../../common/dtos/query/find-country.criteria";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { createCountryIso3 } from "@/shared-kernel/domain/value-objects/country-iso3";
import type { Country } from "../../../domain/countries/country.entity";
import { REVISION_FEATURE } from "../../../domain/feature-observations/constants/feature-names";
import { isCompositeFeature } from "../../../domain/feature-observations/value-objects/country-features";
import { revisions } from "../../../domain/feature-observations/value-objects/growth";
import { applyFeature } from "../../../domain/feature-observations/value-objects/transforms";
import type { Indicator } from "../../../domain/indicators/indicator.entity";
import { createIndicatorCode } from "../../../domain/indicators/value-objects/indicator-code";
import type { Observation } from "../../../domain/observations/observation.entity";
import { SeriesError } from "../../../domain/series/errors/series.error";
import { createPeriodDate } from "../../../domain/shared/value-objects/period-date";
import { createPeriodRange, pointsWithin } from "../../../domain/shared/value-objects/period-range";
import { toPoint } from "../../../domain/shared/value-objects/point";
import type { SeriesHistoryCriteria } from "../../common/dtos/query/series-history.criteria";
import type { GetSeriesRequest } from "../../common/dtos/request/get-series.request";
import type { GetSeriesResponse } from "../../common/dtos/response/get-series.response";
import type { SeriesHistoryModel } from "../../common/dtos/result/series-history.model";
import { toGetSeriesResponse } from "../../common/mappers/series.mapper";
import type { createGetCompositeSeriesHandler } from "../../feature-observations/queries/get-composite-series.handler";

export function createGetSeriesHandler(
  findCountry: Query<FindCountryCriteria, Country | undefined>,
  findIndicator: Query<FindIndicatorCriteria, Indicator | undefined>,
  seriesHistory: Query<SeriesHistoryCriteria, SeriesHistoryModel | undefined>,
  vintages: Query<VintagesCriteria, Observation[]>,
  composite: ReturnType<typeof createGetCompositeSeriesHandler>,
) {
  return {
    async handleAsync(request: GetSeriesRequest, signal?: AbortSignal): Promise<GetSeriesResponse> {
      const { feature } = request;
      const iso3 = createCountryIso3(request.country);
      const code = createIndicatorCode(request.indicator);
      const range = createPeriodRange(request.from, request.to);
      const asOf = request.asOf ? createPeriodDate(request.asOf) : undefined;

      if (isCompositeFeature(code) && !feature) {
        return composite.handleAsync(request, signal);
      }

      const [country, indicator] = await Promise.all([
        findCountry.executeAsync({ iso3 }, signal),
        findIndicator.executeAsync({ code }, signal),
      ]);

      if (!country || !indicator) {
        throw new ErrorException(SeriesError.notFound);
      }

      const history = await seriesHistory.executeAsync(
        {
          countryId: country.id,
          indicatorId: indicator.id,
          publicOnly: true,
          ...(asOf ? { asOf } : {}),
        },
        signal,
      );

      if (!history) {
        throw new ErrorException(SeriesError.notFound);
      }

      const points =
        feature === REVISION_FEATURE
          ? revisions(await vintages.executeAsync({ seriesId: history.series.id }, signal), asOf)
          : applyFeature(history.observations.map(toPoint), history.series.frequency, feature);

      return toGetSeriesResponse(iso3, code, feature, history.series, pointsWithin(points, range));
    },
  };
}
