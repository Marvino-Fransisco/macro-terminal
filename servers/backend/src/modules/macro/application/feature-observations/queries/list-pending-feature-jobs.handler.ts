import type { PendingFeatureJobsCriteria } from "../../common/dtos/query/pending-feature-jobs.criteria";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import type { FeatureJobResponse } from "../../common/dtos/response/feature-job.response";
import type { FeatureJobModel } from "../../common/dtos/result/feature-job.model";

export function createListPendingFeatureJobsHandler(
  pendingFeatureJobs: Query<PendingFeatureJobsCriteria, FeatureJobModel[]>,
) {
  return {
    async handleAsync(limit: number, signal?: AbortSignal): Promise<FeatureJobResponse[]> {
      const rows = await pendingFeatureJobs.executeAsync({ limit }, signal);

      return rows.map(({ countryId, requestedAt }) => ({ countryId, requestedAt }));
    },
  };
}
