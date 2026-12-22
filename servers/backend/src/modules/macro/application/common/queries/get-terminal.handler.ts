import type { PendingFeatureJobsCriteria } from "../dtos/query/pending-feature-jobs.criteria";
import type { FindCountryCriteria } from "../dtos/query/find-country.criteria";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { createCountryIso3 } from "@/shared-kernel/domain/value-objects/country-iso3";
import type { Country } from "../../../domain/countries/country.entity";
import { METRICS } from "../constants/metrics";
import { ScenarioError } from "../../../domain/shared/errors/scenario.error";
import type { Series } from "../../../domain/series/series.entity";
import { toPoint } from "../../../domain/shared/value-objects/point";
import type { CountrySeriesCriteria } from "../dtos/query/country-series.criteria";
import type { LatestPointsCriteria } from "../dtos/query/latest-points.criteria";
import type { TerminalResponse } from "../dtos/response/terminal.response";
import type { FeatureJobModel } from "../dtos/result/feature-job.model";
import { MAX_PENDING_JOBS } from "../constants/pending-jobs";
import type { LatestPointModel } from "../dtos/result/latest-point.model";
import { toTerminalResponse } from "../mappers/terminal.mapper";

export function createGetTerminalHandler(
  findCountry: Query<FindCountryCriteria, Country | undefined>,
  countrySeries: Query<CountrySeriesCriteria, Series[]>,
  latestPoints: Query<LatestPointsCriteria, LatestPointModel[]>,
  pendingFeatureJobs: Query<PendingFeatureJobsCriteria, FeatureJobModel[]>,
  clock: Clock,
) {
  return {
    async handleAsync(countryCode: string, signal?: AbortSignal): Promise<TerminalResponse> {
      const iso3 = createCountryIso3(countryCode);
      const country = await findCountry.executeAsync({ iso3 }, signal);

      if (!country) {
        throw new ErrorException(ScenarioError.countryNotFound);
      }

      const [series, points, jobs] = await Promise.all([
        countrySeries.executeAsync({ countryId: country.id, publicOnly: false }, signal),
        latestPoints.executeAsync(
          { countryId: country.id, codes: METRICS.map(({ code }) => code) },
          signal,
        ),
        pendingFeatureJobs.executeAsync({ limit: MAX_PENDING_JOBS }, signal),
      ]);

      const latest = new Map(points.map((point) => [point.code, toPoint(point)]));
      const isCalculating = jobs.some((job) => job.countryId === country.id);

      return toTerminalResponse(iso3, series, latest, isCalculating, clock.now());
    },
  };
}
