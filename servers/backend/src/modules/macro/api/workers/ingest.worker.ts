import type { MacroJobs } from "../public/macro-jobs";
import { WORKER_BATCH_SIZE } from "./constants/batch";

export function createIngestWorker(
  jobs: Pick<MacroJobs, "claimDueSeriesAsync" | "ingestSeriesAsync">,
) {
  return async () => {
    const due = await jobs.claimDueSeriesAsync(WORKER_BATCH_SIZE);

    for (const { seriesId, provider } of due) {
      try {
        const result = await jobs.ingestSeriesAsync({ seriesId });

        console.info("macro ingestion succeeded", { seriesId, provider, ...result });
      } catch (error) {
        console.error("macro ingestion failed", {
          seriesId,
          provider,
          error: error instanceof Error ? error.message : String(error),
        });
      }
    }

    return due.length;
  };
}
