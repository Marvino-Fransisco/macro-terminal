import type { MacroRepository } from "../../application/common/contracts/outbound/macro-repository";
import type { ComputeFeaturesUseCase } from "../../application/common/contracts/inbound/compute-features";

export function createFeatureWorker(repository: MacroRepository, compute: ComputeFeaturesUseCase) {
  return async () => {
    const jobs = await repository.pendingFeatureJobs(10);
    for (const job of jobs) {
      try {
        const rows = await compute(job.countryId, job.requestedAt);
        console.info("macro features computed", { country: job.countryId, rows });
      } catch (error) {
        console.error("macro features failed; durable job retained", { country: job.countryId, error: error instanceof Error ? error.message : String(error) });
      }
    }
    return jobs.length;
  };
}
