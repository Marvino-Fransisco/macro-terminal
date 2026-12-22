import { createTimedCacheByKey } from "@/platform/caching/timed-cache-by-key";
import {
  createProviderHttpClient,
  type ProviderHttpClient,
} from "@/platform/fetching/provider-http-client";
import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import type { ReleaseHistorySource } from "../../../application/common/contracts/outbound/release-history-source";
import { createPeriodDate } from "../../../domain/shared/value-objects/period-date";
import {
  ALL_VINTAGES,
  OBSERVATIONS_PAGE_SIZE,
  RELEASE_CACHE_MS,
  RELEASE_RETRY_MS,
  SCHEDULE_PAGE_SIZE,
} from "../constants/fred";
import { fredFirstReleasesResponseSchema } from "./dtos/response/fred-first-releases.response";
import { fredReleaseScheduleResponseSchema } from "./dtos/response/fred-release-schedule.response";
import { createFredClient } from "./fred-client";

export function createFredReleaseHistorySource(
  apiKey: string,
  baseUrl: string,
  clock: Clock,
  http: ProviderHttpClient = createProviderHttpClient({ clock }),
): ReleaseHistorySource {
  const client = createFredClient(apiKey, baseUrl, http);

  const firstReleases = createTimedCacheByKey(
    async (seriesId: string) => {
      const rows = await client.listAsync(
        "series/observations",
        { ...ALL_VINTAGES, series_id: seriesId, output_type: "4", sort_order: "asc" },
        OBSERVATIONS_PAGE_SIZE,
        (body) => {
          const { count, observations } = fredFirstReleasesResponseSchema.parse(body);

          return { count, rows: observations };
        },
      );

      return rows.map(({ date, realtime_start: releasedOn }) => ({
        periodDate: createPeriodDate(date),
        releasedOn: createPeriodDate(releasedOn),
      }));
    },
    RELEASE_CACHE_MS,
    RELEASE_RETRY_MS,
    clock,
  );

  const schedules = createTimedCacheByKey(
    async (releaseId: string) => {
      const rows = await client.listAsync(
        "release/dates",
        { release_id: releaseId, include_release_dates_with_no_data: "true", sort_order: "asc" },
        SCHEDULE_PAGE_SIZE,
        (body) => {
          const { count, release_dates: dates } = fredReleaseScheduleResponseSchema.parse(body);

          return { count, rows: dates };
        },
      );

      return rows.map(({ date }) => createPeriodDate(date));
    },
    RELEASE_CACHE_MS,
    RELEASE_RETRY_MS,
    clock,
  );

  return {
    listFirstReleasesAsync: (seriesId) => firstReleases.getAsync(seriesId),
    listReleaseDatesAsync: (releaseId) => schedules.getAsync(releaseId),
  };
}
