import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import { computeCountryFeatures } from "../../../domain/feature-observations/value-objects/country-features";
import type { Series } from "../../../domain/series/series.entity";
import type { FeatureStore } from "../../common/contracts/outbound/feature-store";
import type { CountrySeriesCriteria } from "../../common/dtos/query/country-series.criteria";
import type { SeriesHistoryCriteria } from "../../common/dtos/query/series-history.criteria";
import type { ComputeFeaturesRequest } from "../../common/dtos/request/compute-features.request";
import type { SeriesHistoryModel } from "../../common/dtos/result/series-history.model";

export function createComputeFeaturesHandler(
  countrySeries: Query<CountrySeriesCriteria, Series[]>,
  seriesHistory: Query<SeriesHistoryCriteria, SeriesHistoryModel | undefined>,
  store: FeatureStore,
  clock: Clock,
) {
  return {
    async handleAsync(
      { countryId, requestedAt }: ComputeFeaturesRequest,
      signal?: AbortSignal,
    ): Promise<number> {
      const series = await countrySeries.executeAsync({ countryId, publicOnly: false }, signal);
      const loaded: SeriesHistoryModel[] = [];

      for (const indicatorId of new Set(series.map((item) => item.indicatorId))) {
        const history = await seriesHistory.executeAsync(
          { countryId, indicatorId, publicOnly: false },
          signal,
        );

        if (history) {
          loaded.push(history);
        }
      }

      const now = clock.now();
      const features = computeCountryFeatures(countryId, loaded, now);

      await store.saveAsync({ countryId, features, requestedAt, now }, signal);

      return features.length;
    },
  };
}
