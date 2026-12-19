import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { ProviderError } from "../../application/common/errors/provider.error";
import type { ProviderSeriesMetadataResponse } from "../../application/common/dtos/response/provider-series-metadata.response";
import type { MacroDataProvider } from "../../application/common/contracts/outbound/macro-data-provider";
import type { ReleaseEventInput } from "../../domain/release-events/release-event.entity";
import { createPeriodDate } from "../../domain/shared/value-objects/period-date";
import { createPoint, type Point } from "../../domain/shared/value-objects/point";
import { type Frequency } from "../../domain/shared/value-objects/frequency";
import {
  createProviderHttpClient,
  parseProviderNumber,
  type ProviderHttpClient,
} from "@/platform/fetching/provider-http-client";
import { fredObservationsResponseSchema } from "./v1/dtos/response/fred-observations.response";
import { fredReleaseDatesResponseSchema } from "./v1/dtos/response/fred-release-dates.response";
import { fredSeriesReleaseResponseSchema } from "./v1/dtos/response/fred-series-release.response";
import { fredSeriesResponseSchema } from "./v1/dtos/response/fred-series.response";

const frequencies: Record<string, Frequency> = {
  D: "daily",
  W: "weekly",
  BW: "weekly",
  M: "monthly",
  Q: "quarterly",
  A: "annual",
};

export function createFredProvider(
  apiKey: string,
  baseUrl: string,
  http: ProviderHttpClient = createProviderHttpClient(),
): MacroDataProvider {
  if (!apiKey.trim())
    {throw new ErrorException(ProviderError.missingApiKey);}

  function url(path: string, params: Record<string, string>): URL {
    try {
      const result = new URL(`${baseUrl}/${path}`);
      result.search = new URLSearchParams({
        ...params,
        api_key: apiKey,
        file_type: "json",
      }).toString();
      return result;
    } catch {
      throw new ErrorException(ProviderError.invalidRequest);
    }
  }

  return {
    async fetchObservationsAsync(request): Promise<Point[]> {
      const points: Point[] = [];
      let offset = 0;
      let count = Infinity;

      while (offset < count) {
        const params: Record<string, string> = {
          series_id: request.providerSeriesId,
          limit: "100000",
          offset: String(offset),
          sort_order: "asc",
        };

        if (request.from) {params.observation_start = request.from;}
        if (request.to) {params.observation_end = request.to;}
        if (request.firstRelease) {params.output_type = "4";}

        const page = fredObservationsResponseSchema.parse(
          await http.jsonAsync(url("series/observations", params)),
        );

        count = page.count;

        if (page.observations.length === 0 && offset < count)
          {throw new ErrorException(ProviderError.incompletePagination);}

        for (const observation of page.observations) {
          const value = parseProviderNumber(observation.value);
          if (value !== undefined)
            {points.push(createPoint(observation.date, value));}
        }

        offset += page.observations.length;
      }

      return points;
    },

    async fetchSeriesMetadataAsync(id): Promise<ProviderSeriesMetadataResponse> {
      const data = fredSeriesResponseSchema.parse(
        await http.jsonAsync(url("series", { series_id: id })),
      )
      const metadata = data.seriess[0];

      if (!metadata || metadata.id !== id)
        {throw new ErrorException(ProviderError.missingMetadata).with({ id });}

      const updated = new Date(metadata.last_updated);
      const release = fredSeriesReleaseResponseSchema.parse(
        await http.jsonAsync(url("series/release", { series_id: id })),
      ).releases[0];

      return {
        id,
        title: metadata.title,
        unit: metadata.units,
        frequency: frequencies[metadata.frequency_short] ?? "irregular",
        seasonalAdjustment:
          metadata.seasonal_adjustment_short === "SA"
            ? "sa"
            : metadata.seasonal_adjustment_short === "SAAR"
              ? "saar"
              : metadata.seasonal_adjustment_short === "NSA"
                ? "nsa"
                : "unknown",
        notes: metadata.notes ?? "",
        lastUpdated: Number.isFinite(updated.getTime()) ? updated : null,
        releaseId: release ? String(release.id) : null,
      };
    },

    async fetchReleaseEventsAsync(from, to): Promise<ReleaseEventInput[]> {
      const events: ReleaseEventInput[] = [];
      let offset = 0;
      let count = Infinity;

      while (offset < count) {
        const page = fredReleaseDatesResponseSchema.parse(
          await http.jsonAsync(
            url("releases/dates", {
              realtime_start: from,
              realtime_end: to,
              include_release_dates_with_no_data: "true",
              limit: "1000",
              offset: String(offset),
            }),
          ),
        );

        count = page.count;
        if (page.release_dates.length === 0 && offset < count)
          {throw new ErrorException(ProviderError.incompletePagination);}

        for (const release of page.release_dates) {
          events.push({
            provider: "fred",
            releaseId: String(release.release_id),
            releaseName: release.release_name,
            scheduledDate: createPeriodDate(release.date),
            publishedAt: null,
          });
        }

        offset += page.release_dates.length;
      }

      return events;
    },
  };
}
