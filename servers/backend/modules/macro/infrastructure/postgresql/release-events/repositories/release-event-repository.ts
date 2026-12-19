import { createReleaseEvent } from "../../../../domain/release-events/release-event.entity";
import { and, eq, gte } from "drizzle-orm";
import type { Database } from "@/platform/persistence/supabase/supabase.connection";
import { getConnection } from "@/platform/persistence/drizzle-unit-of-work";
import type { ReleaseEventRepository } from "../../../../domain/release-events/release-event-repository";
import { toPeriodDate } from "../../../../domain/shared/value-objects/period-date";
import { INSERT_BATCH_SIZE } from "../../constants/batch-size";
import { seriesTable } from "../../series/configurations/series.schema";
import { releaseEventsTable } from "../configurations/release-event.schema";

export function createReleaseEventRepository(db: Database): ReleaseEventRepository {
  return {
    async addAsync(events, now) {
      const today = toPeriodDate(now);
      for (let start = 0; start < events.length; start += INSERT_BATCH_SIZE) {
        await getConnection(db).transaction(async (tx) => {
          const inserted = await tx
            .insert(releaseEventsTable)
            .values(events.slice(start, start + INSERT_BATCH_SIZE).map((event) => createReleaseEvent(crypto.randomUUID(), event, now)))
            .onConflictDoNothing()
            .returning();
          for (const release of inserted) {
            if (release.scheduledDate < today) {
              continue;
            }
            const scheduled = new Date(Math.max(now.getTime(), Date.parse(release.scheduledDate)));
            await tx
              .update(seriesTable)
              .set({ nextPollAt: scheduled, updatedAt: now })
              .where(
                and(
                  eq(seriesTable.provider, release.provider),
                  eq(seriesTable.providerReleaseId, release.releaseId),
                  gte(seriesTable.nextPollAt, scheduled),
                ),
              );
          }
        });
      }
    },
  };
}
