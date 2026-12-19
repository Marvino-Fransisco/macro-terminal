import type { MacroRepository } from "../../application/common/contracts/outbound/macro-repository";
import type { IngestSeriesUseCase } from "../../application/common/contracts/inbound/ingest-series";

export function createIngestWorker(repository: MacroRepository, ingest: IngestSeriesUseCase) {
  return async () => {
    const due = await repository.claimDue({ now: new Date(), limit: 10 });
    for (const series of due) {
      try {
        const result = await ingest(series);
        console.info("macro ingestion succeeded", { seriesId: series.id, provider: series.provider, ...result });
      } catch (error) {
        console.error("macro ingestion failed", { seriesId: series.id, provider: series.provider, error: error instanceof Error ? error.message : String(error) });
      }
    }
    return due.length;
  };
}
