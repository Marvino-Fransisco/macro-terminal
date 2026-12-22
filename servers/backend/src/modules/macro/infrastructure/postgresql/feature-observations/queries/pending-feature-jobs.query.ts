import type { PendingFeatureJobsCriteria } from "../../../../application/common/dtos/query/pending-feature-jobs.criteria";
import { asc } from "drizzle-orm";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import type { Database } from "@/platform/persistence/supabase/supabase.connection";
import { getConnection } from "@/platform/persistence/drizzle-unit-of-work";
import type { FeatureJobModel } from "../../../../application/common/dtos/result/feature-job.model";
import { featureJobsTable } from "../../configurations/feature-job.schema";

export function createPendingFeatureJobsQuery(
  db: Database,
): Query<PendingFeatureJobsCriteria, FeatureJobModel[]> {
  return {
    async executeAsync({ limit }) {
      return getConnection(db)
        .select()
        .from(featureJobsTable)
        .orderBy(asc(featureJobsTable.requestedAt))
        .limit(limit);
    },
  };
}
