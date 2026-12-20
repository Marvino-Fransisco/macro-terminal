import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import {
  createProviderHttpClient,
  parseProviderNumber,
  type ProviderHttpClient,
} from "@/platform/fetching/provider-http-client";
import type { MacroDataProvider } from "../../../application/common/contracts/outbound/macro-data-provider";
import { ProviderError } from "../../../application/common/errors/provider.error";
import { createPeriodDate } from "../../../domain/shared/value-objects/period-date";
import { createPoint } from "../../../domain/shared/value-objects/point";
import { OBSERVATIONS_PAGE_SIZE, RELEASES_PAGE_SIZE } from "../constants/fred";
import { createFredClient } from "./fred-client";
import { fredObservationsResponseSchema } from "./dtos/response/fred-observations.response";
import { fredReleaseDatesResponseSchema } from "./dtos/response/fred-release-dates.response";
import { fredSeriesReleaseResponseSchema } from "./dtos/response/fred-series-release.response";
import { fredSeriesResponseSchema } from "./dtos/response/fred-series.response";
import { toProviderSeriesMetadata } from "./mappers/fred-series.mapper";

export function createFredMacroDataProvider(
  apiKey: string,
  baseUrl: string,
  http: ProviderHttpClient = createProviderHttpClient(),
): MacroDataProvider {
  const client = createFredClient(apiKey, baseUrl, http);

  return {
    async fetchObservationsAsync({ providerSeriesId, from, to, firstRelease }) {
      const params = {
        series_id: providerSeriesId,
        sort_order: "asc",
        ...(from && { observation_start: from }),
        ...(to && { observation_end: to }),
        ...(firstRelease && { output_type: "4" }),
      };

      const rows = await client.listAsync(
        "series/observations",
        params,
        OBSERVATIONS_PAGE_SIZE,
        (body) => {
          const { count, observations } = fredObservationsResponseSchema.parse(body);

          return { count, rows: observations };
        },
      );

      return rows.flatMap((row) => {
        const value = parseProviderNumber(row.value);

        return value === undefined ? [] : [createPoint(row.date, value)];
      });
    },

    async fetchSeriesMetadataAsync(id) {
      const params = { series_id: id };

      const [series] = fredSeriesResponseSchema.parse(
        await client.getAsync("series", params),
      ).seriess;

      if (series?.id !== id) {
        throw new ErrorException(ProviderError.missingMetadata).with({ id });
      }

      const [release] = fredSeriesReleaseResponseSchema.parse(
        await client.getAsync("series/release", params),
      ).releases;

      return toProviderSeriesMetadata(series, release);
    },

    async fetchReleaseEventsAsync(from, to) {
      const params = {
        realtime_start: from,
        realtime_end: to,
        include_release_dates_with_no_data: "true",
      };

      const rows = await client.listAsync("releases/dates", params, RELEASES_PAGE_SIZE, (body) => {
        const page = fredReleaseDatesResponseSchema.parse(body);

        return { count: page.count, rows: page.release_dates };
      });

      return rows.map((release) => ({
        provider: "fred",
        releaseId: String(release.release_id),
        releaseName: release.release_name,
        scheduledDate: createPeriodDate(release.date),
        publishedAt: null,
      }));
    },
  };
}
