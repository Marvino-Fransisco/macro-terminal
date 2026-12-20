import type { MacroJobs } from "../public/macro-jobs";
import { WORKER_BATCH_SIZE } from "./constants/batch";

export function createFeatureWorker(
  jobs: Pick<MacroJobs, "listPendingFeatureJobsAsync" | "computeFeaturesAsync">,
) {
  return async () => {
    const pending = await jobs.listPendingFeatureJobsAsync(WORKER_BATCH_SIZE);

    for (const { countryId, requestedAt } of pending) {
      try {
        const rows = await jobs.computeFeaturesAsync({ countryId, requestedAt });

        console.info("macro features computed", { country: countryId, rows });
      } catch (error) {
        console.error("macro features failed; durable job retained", {
          country: countryId,
          error: error instanceof Error ? error.message : String(error),
        });
      }
    }

    return pending.length;
  };
}
