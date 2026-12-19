import { createFeatureObservation } from "../../../../domain/feature-observations/feature-observation.entity";
import { and, eq, inArray, lte, sql } from "drizzle-orm";
import type { Database } from "@/platform/persistence/supabase/supabase.connection";
import { getConnection } from "@/platform/persistence/drizzle-unit-of-work";
import type { FeatureStore } from "../../../../application/common/contracts/outbound/feature-store";
import { INSERT_BATCH_SIZE } from "../../constants/batch-size";
import { featureJobsTable } from "../../configurations/feature-job.schema";
import { featureObservationsTable } from "../../feature-observations/configurations/feature-observation.schema";

export function createDrizzleFeatureStore(db: Database): FeatureStore {
  return {
    async saveAsync({ countryId, features, requestedAt, now }) {
      await getConnection(db).transaction(async (tx) => {
        await tx.execute(
          sql`select pg_advisory_xact_lock(hashtext(${`features:${countryId}`}))`,
        );
        const [job] = await tx
          .select()
          .from(featureJobsTable)
          .where(eq(featureJobsTable.countryId, countryId))
          .for("update");
        if (!job || job.requestedAt.getTime() !== requestedAt.getTime()) {
          return;
        }
        const existing = await tx
          .select({
            id: featureObservationsTable.id,
            featureCode: featureObservationsTable.featureCode,
            periodDate: featureObservationsTable.periodDate,
          })
          .from(featureObservationsTable)
          .where(eq(featureObservationsTable.countryId, countryId));
        const incoming = new Set(
          features.map(
            (feature) => `${feature.featureCode}:${feature.periodDate}`,
          ),
        );
        const obsolete = existing.flatMap((feature) => (incoming.has(`${feature.featureCode}:${feature.periodDate}`) ? [] : [feature.id]));
        for (let i = 0; i < features.length; i += INSERT_BATCH_SIZE) {
          await tx
            .insert(featureObservationsTable)
            .values(features.slice(i, i + INSERT_BATCH_SIZE).map((feature) => createFeatureObservation(crypto.randomUUID(), feature, now)))
            .onConflictDoUpdate({
              target: [
                featureObservationsTable.countryId,
                featureObservationsTable.featureCode,
                featureObservationsTable.periodDate,
              ],
              set: {
                value: sql`excluded.value`,
                sourceSeriesIds: sql`excluded.source_series_ids`,
                computedAt: sql`excluded.computed_at`,
                updatedAt: now,
              },
            });
        }
        for (let i = 0; i < obsolete.length; i += INSERT_BATCH_SIZE) {
          await tx
            .delete(featureObservationsTable)
            .where(
              inArray(featureObservationsTable.id, obsolete.slice(i, i + INSERT_BATCH_SIZE)),
            );
        }
        await tx
          .delete(featureJobsTable)
          .where(
            and(
              eq(featureJobsTable.countryId, countryId),
              lte(featureJobsTable.requestedAt, requestedAt),
            ),
          );
      });
    },
  };
}
