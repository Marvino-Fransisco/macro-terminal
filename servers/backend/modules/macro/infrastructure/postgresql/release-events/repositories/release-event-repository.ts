import { and, eq, gte, lte } from "drizzle-orm";
import type { Database } from "@/platform/persistence/supabase/supabase.connection";
import { getConnection } from "@/platform/persistence/drizzle-unit-of-work";
import type { ReleaseEventRepository } from "../../../../domain/release-events/release-event-repository";
import { INSERT_BATCH_SIZE } from "../../constants/batch-size";
import { releaseEventsTable } from "../configurations/release-event.schema";

export function createReleaseEventRepository(db: Database): ReleaseEventRepository {
  return {
    async getScheduledAsync(provider, from, to) {
      return getConnection(db)
        .select()
        .from(releaseEventsTable)
        .where(
          and(
            eq(releaseEventsTable.provider, provider),
            gte(releaseEventsTable.scheduledDate, from),
            lte(releaseEventsTable.scheduledDate, to),
          ),
        );
    },

    async addAsync(events) {
      await getConnection(db).transaction(async (tx) => {
        for (let start = 0; start < events.length; start += INSERT_BATCH_SIZE) {
          await tx
            .insert(releaseEventsTable)
            .values(events.slice(start, start + INSERT_BATCH_SIZE))
            .onConflictDoNothing();
        }
      });
    },
  };
}
