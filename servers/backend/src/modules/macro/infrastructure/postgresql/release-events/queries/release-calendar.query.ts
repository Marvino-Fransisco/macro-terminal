import { and, asc, gte, lte, sql } from "drizzle-orm";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import type { Database } from "@/platform/persistence/postgres/postgres.connection";
import { getConnection } from "@/platform/persistence/drizzle-unit-of-work";
import type { ReleaseEvent } from "../../../../domain/release-events/release-event.entity";
import type { ReleaseCalendarCriteria } from "../../../../application/common/dtos/query/release-calendar.criteria";
import { releaseEventsTable } from "../../release-events/configurations/release-event.schema";
import { seriesTable } from "../../series/configurations/series.schema";

export function createReleaseCalendarQuery(
  db: Database,
): Query<ReleaseCalendarCriteria, ReleaseEvent[]> {
  return {
    async executeAsync({ from, to, countryId }) {
      return getConnection(db)
        .select()
        .from(releaseEventsTable)
        .where(
          and(
            gte(releaseEventsTable.scheduledDate, from),
            lte(releaseEventsTable.scheduledDate, to),
            countryId
              ? sql`exists (select 1 from ${seriesTable} where ${seriesTable.provider} = ${releaseEventsTable.provider} and ${seriesTable.providerReleaseId} = ${releaseEventsTable.releaseId} and ${seriesTable.countryId} = ${countryId} and ${seriesTable.isActive} and ${seriesTable.redistributable})`
              : undefined,
          ),
        )
        .orderBy(asc(releaseEventsTable.scheduledDate));
    },
  };
}
