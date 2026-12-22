import type { FindIndicatorCriteria } from "../dtos/query/find-indicator.criteria";
import type { FindCountryCriteria } from "../dtos/query/find-country.criteria";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { createCountryIso3 } from "@/shared-kernel/domain/value-objects/country-iso3";
import type { Country } from "../../../domain/countries/country.entity";
import { isDerivedFeature } from "../../../domain/feature-observations/value-objects/country-features";
import type { FeatureObservation } from "../../../domain/feature-observations/feature-observation.entity";
import { createFeatureCode } from "../../../domain/feature-observations/value-objects/feature-code";
import type { Indicator } from "../../../domain/indicators/indicator.entity";
import { createIndicatorCode } from "../../../domain/indicators/value-objects/indicator-code";
import { ScenarioError } from "../../../domain/shared/errors/scenario.error";
import { findMetric } from "../../../domain/shared/value-objects/metric";
import { createPeriodRange } from "../../../domain/shared/value-objects/period-range";
import { toPoint } from "../../../domain/shared/value-objects/point";
import { METRICS } from "../constants/metrics";
import type { FeatureHistoryCriteria } from "../dtos/query/feature-history.criteria";
import type { SeriesHistoryCriteria } from "../dtos/query/series-history.criteria";
import type { GetMetricHistoryRequest } from "../dtos/request/get-metric-history.request";
import type { MetricHistoryResponse } from "../dtos/response/metric-history.response";
import type { SeriesHistoryModel } from "../dtos/result/series-history.model";

export function createGetMetricHistoryHandler(
  findCountry: Query<FindCountryCriteria, Country | undefined>,
  findIndicator: Query<FindIndicatorCriteria, Indicator | undefined>,
  featureHistory: Query<FeatureHistoryCriteria, FeatureObservation[]>,
  seriesHistory: Query<SeriesHistoryCriteria, SeriesHistoryModel | undefined>,
) {
  return {
    async handleAsync(
      request: GetMetricHistoryRequest,
      signal?: AbortSignal,
    ): Promise<MetricHistoryResponse> {
      const metric = findMetric(METRICS, request.code);
      const range = createPeriodRange(request.from);

      const country = await findCountry.executeAsync(
        { iso3: createCountryIso3(request.country) },
        signal,
      );

      if (!country) {
        throw new ErrorException(ScenarioError.countryNotFound);
      }

      const scope = { countryId: country.id, ...range };

      if (isDerivedFeature(metric.code)) {
        const points = await featureHistory.executeAsync(
          { ...scope, code: createFeatureCode(metric.code) },
          signal,
        );

        return { metric, observations: points.map(toPoint) };
      }

      const indicator = await findIndicator.executeAsync(
        { code: createIndicatorCode(metric.code) },
        signal,
      );

      const history = indicator
        ? await seriesHistory.executeAsync(
            { ...scope, indicatorId: indicator.id, publicOnly: false },
            signal,
          )
        : undefined;

      return { metric, observations: history?.observations.map(toPoint) ?? [] };
    },
  };
}
