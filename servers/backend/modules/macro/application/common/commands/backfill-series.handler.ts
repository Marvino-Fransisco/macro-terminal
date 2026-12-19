import type { MacroRepository } from "../contracts/outbound/macro-repository";
import { createPeriodDate } from "../../../domain/shared/value-objects/period-date";
import type { BackfillSeriesUseCase } from "../contracts/inbound/backfill-series";
import type { IngestSeriesUseCase } from "../contracts/inbound/ingest-series";

export function createBackfillSeries(
  repository: MacroRepository,
  ingest: IngestSeriesUseCase,
): BackfillSeriesUseCase {
  return async (seriesId, from, to) => {
    createPeriodDate(from);
    createPeriodDate(to);
    if (from > to) throw new Error("Backfill start must not exceed end");
    const series = await repository.findSeries(seriesId);
    if (!series) throw new Error("Series not found");
    return ingest(series, { from, to });
  };
}
