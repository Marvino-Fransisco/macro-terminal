import { and, asc, eq, gte, lte } from "drizzle-orm";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import type { Database } from "@/platform/persistence/supabase/supabase.connection";
import { getConnection } from "@/platform/persistence/drizzle-unit-of-work";
import type { FeatureObservation } from "../../../../domain/feature-observations/feature-observation.entity";
import type { FeatureHistoryCriteria } from "../../../../application/common/dtos/query/feature-history.criteria";
import { featureObservationsTable } from "../../feature-observations/configurations/feature-observation.schema";

export function createFeatureHistoryQuery(
  db: Database,
): Query<FeatureHistoryCriteria, FeatureObservation[]> {
  return {
    async executeAsync({ countryId, code, from, to }) {
      return getConnection(db)
        .select()
        .from(featureObservationsTable)
        .where(
          and(
            eq(featureObservationsTable.countryId, countryId),
            eq(featureObservationsTable.featureCode, code),
            from ? gte(featureObservationsTable.periodDate, from) : undefined,
            to ? lte(featureObservationsTable.periodDate, to) : undefined,
          ),
        )
        .orderBy(asc(featureObservationsTable.periodDate));
    },
  };
}
