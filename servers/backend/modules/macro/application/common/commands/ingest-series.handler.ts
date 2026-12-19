import type { IngestSeriesUseCase } from "../contracts/inbound/ingest-series";
import type { MacroDataProvider } from "../contracts/outbound/macro-data-provider";
import type { MacroRepository } from "../contracts/outbound/macro-repository";
import type { Frequency } from "../../../domain/shared/value-objects/frequency";
import type { Provider } from "../../../domain/shared/value-objects/provider";
import type { Point } from "../../../domain/shared/value-objects/point";
import { createPeriodDate } from "../../../domain/shared/value-objects/period-date";

export function nextPollAt(frequency: Frequency, now: Date): Date {
  const hours: Record<Frequency, number> = { daily: 6, weekly: 12, monthly: 24, quarterly: 24, annual: 168, irregular: 6 };
  return new Date(now.getTime() + hours[frequency] * 3600_000);
}

export function normalizeObservations(points: Point[]): Point[] {
  const unique = new Map<string, Point>();
  for (const point of points) {
    createPeriodDate(point.periodDate);
    if (!Number.isFinite(point.value)) throw new Error("Cannot ingest a non-finite observation");
    const previous = unique.get(point.periodDate);
    if (previous && previous.value !== point.value) throw new Error(`Conflicting provider values for ${point.periodDate}`);
    unique.set(point.periodDate, point);
  }
  return [...unique.values()].sort((a, b) => a.periodDate.localeCompare(b.periodDate));
}

export function createIngestSeries(repository: MacroRepository, resolve: (provider: Provider) => MacroDataProvider, clock = () => new Date()): IngestSeriesUseCase {
  return async (series, range) => {
    const runId = await repository.startRun(series.id);
    try {
      let from = range?.from;
      if (!range && series.frequency === "daily" && series.lastPolledAt) {
        const history = await repository.history({ countryId: series.countryId, indicatorId: series.indicatorId, publicOnly: false });
        const latest = history?.series.id === series.id ? history.observations.at(-1) : undefined;
        if (latest) from = new Date(Date.parse(latest.periodDate) - 30 * 86400_000).toISOString().slice(0, 10);
      }
      const points = normalizeObservations(await resolve(series.provider).fetchObservations({
        providerSeriesId: series.providerSeriesId,
        ...(from ? { from } : {}), ...(range ? { to: range.to } : {}),
      }));
      const now = clock();
      const inserted = await repository.completeRun({ runId, series, points, now, nextPollAt: nextPollAt(series.frequency, now) });
      return { rowsFetched: points.length, rowsInserted: inserted };
    } catch (error) {
      await repository.failRun({ runId, seriesId: series.id, error: error instanceof Error ? error.message : "Unknown ingestion error", nextPollAt: new Date(clock().getTime() + 15 * 60_000) });
      throw error;
    }
  };
}
