import { and, asc, desc, eq, gte, sql } from "drizzle-orm";
import type { Database } from "@/platform/persistence/supabase/supabase.connection";
import { getConnection } from "@/platform/persistence/drizzle-unit-of-work";
import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import type { IngestionLog } from "../../../../application/common/contracts/outbound/ingestion-log";
import { createRevisions } from "../../../../domain/observations/observation.entity";
import { SeriesError } from "../../../../domain/series/errors/series.error";
import { pollAfterRelease } from "../../../../domain/series/value-objects/polling";
import { toPeriodDate } from "../../../../domain/shared/value-objects/period-date";
import { INSERT_BATCH_SIZE } from "../../constants/batch-size";
import { featureJobsTable } from "../../configurations/feature-job.schema";
import { ingestionRunsTable } from "../../configurations/ingestion-run.schema";
import { observationsTable } from "../../observations/configurations/observation.schema";
import { releaseEventsTable } from "../../release-events/configurations/release-event.schema";
import { seriesTable } from "../../series/configurations/series.schema";

export function createDrizzleIngestionLog(db: Database): IngestionLog {
  return {
    async startAsync(seriesId) {
      const [run] = await getConnection(db)
        .insert(ingestionRunsTable)
        .values({ seriesId })
        .returning();
      if (!run) {
        throw new ErrorException(SeriesError.runNotCreated);
      }
      return run.id;
    },

    async completeAsync({ runId, series, points, now, nextPollAt }) {
      return getConnection(db).transaction(async (tx) => {
        await tx.execute(
          sql`select pg_advisory_xact_lock(hashtext(${series.id}))`,
        );
        const latest = await tx
          .selectDistinctOn([observationsTable.periodDate])
          .from(observationsTable)
          .where(eq(observationsTable.seriesId, series.id))
          .orderBy(
            observationsTable.periodDate,
            desc(observationsTable.realtimeStart),
          );
        const realtimeStart = toPeriodDate(now);
        const changed = createRevisions(series.id, latest, points, realtimeStart);
        for (let start = 0; start < changed.length; start += INSERT_BATCH_SIZE) {
          await tx.insert(observationsTable).values(changed.slice(start, start + INSERT_BATCH_SIZE));
        }
        const [release] = await tx
          .select()
          .from(releaseEventsTable)
          .where(
            and(
              eq(releaseEventsTable.provider, series.provider),
              eq(releaseEventsTable.releaseId, series.providerReleaseId ?? ""),
              gte(releaseEventsTable.scheduledDate, realtimeStart),
            ),
          )
          .orderBy(asc(releaseEventsTable.scheduledDate))
          .limit(1);
        await tx
          .update(seriesTable)
          .set({ lastPolledAt: now, nextPollAt: pollAfterRelease(nextPollAt, release?.scheduledDate, now), updatedAt: now })
          .where(eq(seriesTable.id, series.id));
        await tx
          .update(ingestionRunsTable)
          .set({
            status: "succeeded",
            finishedAt: now,
            rowsFetched: points.length,
            rowsInserted: changed.length,
          })
          .where(eq(ingestionRunsTable.id, runId));
        if (changed.length > 0) {
          await tx
            .insert(featureJobsTable)
            .values({ countryId: series.countryId, requestedAt: now })
            .onConflictDoUpdate({
              target: featureJobsTable.countryId,
              set: {
                requestedAt: sql`greatest(${featureJobsTable.requestedAt} + interval '1 millisecond', ${now.toISOString()}::timestamptz)`,
              },
            });
        }
        return changed.length;
      });
    },

    async failAsync({ runId, seriesId, error, now, nextPollAt }) {
      await getConnection(db).transaction(async (tx) => {
        await tx
          .update(ingestionRunsTable)
          .set({ status: "failed", finishedAt: now, error })
          .where(eq(ingestionRunsTable.id, runId));
        await tx
          .update(seriesTable)
          .set({ nextPollAt, updatedAt: now })
          .where(eq(seriesTable.id, seriesId));
      });
    },
  };
}
