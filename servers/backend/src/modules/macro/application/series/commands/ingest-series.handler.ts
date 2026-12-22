import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { SeriesError } from "../../../domain/series/errors/series.error";
import type { SeriesRepository } from "../../../domain/series/series-repository";
import {
  dailyOverlapStart,
  nextPollAt,
  retryAt,
} from "../../../domain/series/value-objects/polling";
import { createPeriodRange } from "../../../domain/shared/value-objects/period-range";
import { normalizePoints } from "../../../domain/shared/value-objects/point";
import type { IngestionLog } from "../../common/contracts/outbound/ingestion-log";
import type { MacroDataProviderResolver } from "../../common/contracts/outbound/macro-data-provider-resolver";
import type { SeriesHistoryCriteria } from "../../common/dtos/query/series-history.criteria";
import type { IngestSeriesRequest } from "../../common/dtos/request/ingest-series.request";
import type { IngestSeriesResponse } from "../../common/dtos/response/ingest-series.response";
import type { SeriesHistoryModel } from "../../common/dtos/result/series-history.model";

export function createIngestSeriesHandler(
  repository: SeriesRepository,
  seriesHistory: Query<SeriesHistoryCriteria, SeriesHistoryModel | undefined>,
  log: IngestionLog,
  resolve: MacroDataProviderResolver,
  clock: Clock,
) {
  return {
    async handleAsync(
      request: IngestSeriesRequest,
      signal?: AbortSignal,
    ): Promise<IngestSeriesResponse> {
      const range = createPeriodRange(request.from, request.to);
      const series = await repository.getByIdAsync(request.seriesId, signal);

      if (!series) {
        throw new ErrorException(SeriesError.notFound).with({ seriesId: request.seriesId });
      }

      const { id: seriesId, countryId, indicatorId, frequency } = series;
      const runId = await log.startAsync(seriesId, signal);

      try {
        const isIncremental =
          !range.from && !range.to && frequency === "daily" && series.lastPolledAt !== null;

        const history = isIncremental
          ? await seriesHistory.executeAsync({ countryId, indicatorId, publicOnly: false }, signal)
          : undefined;

        const latest = history?.series.id === seriesId ? history.observations.at(-1) : undefined;

        const fetched = await resolve(series.provider).fetchObservationsAsync(
          {
            providerSeriesId: series.providerSeriesId,
            ...range,
            ...(latest ? { from: dailyOverlapStart(latest.periodDate) } : {}),
          },
          signal,
        );

        const points = normalizePoints(fetched);
        const now = clock.now();

        const rowsInserted = await log.completeAsync(
          { runId, series, points, now, nextPollAt: nextPollAt(frequency, now) },
          signal,
        );

        return { rowsFetched: points.length, rowsInserted };
      } catch (error) {
        const now = clock.now();

        await log.failAsync(
          {
            runId,
            seriesId,
            error: error instanceof Error ? error.message : "Unknown ingestion error",
            now,
            nextPollAt: retryAt(now),
          },
          signal,
        );

        throw error;
      }
    },
  };
}
