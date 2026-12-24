import { and, eq, gte, max } from "drizzle-orm";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import { createCountryIso3 } from "@/shared-kernel/domain/value-objects/country-iso3";
import type { Database } from "@/platform/persistence/postgres/postgres.connection";
import { getConnection } from "@/platform/persistence/drizzle-unit-of-work";
import type { RecentUpdatesCriteria } from "../../../../application/common/dtos/query/recent-updates.criteria";
import type { RecentUpdateModel } from "../../../../application/common/dtos/result/recent-update.model";
import { countriesTable } from "../../countries/configurations/country.schema";
import { indicatorsTable } from "../../indicators/configurations/indicator.schema";
import { observationsTable } from "../../observations/configurations/observation.schema";
import { seriesTable } from "../configurations/series.schema";

export function createRecentUpdatesQuery(
  db: Database,
): Query<RecentUpdatesCriteria, RecentUpdateModel[]> {
  return {
    async executeAsync({ countryIso3, since }) {
      const rows = await getConnection(db)
        .select({ code: indicatorsTable.code, updatedOn: max(observationsTable.realtimeStart) })
        .from(observationsTable)
        .innerJoin(seriesTable, eq(seriesTable.id, observationsTable.seriesId))
        .innerJoin(indicatorsTable, eq(indicatorsTable.id, seriesTable.indicatorId))
        .innerJoin(countriesTable, eq(countriesTable.id, seriesTable.countryId))
        .where(
          and(
            eq(countriesTable.iso3, createCountryIso3(countryIso3)),
            eq(seriesTable.isActive, true),
            gte(observationsTable.realtimeStart, since),
          ),
        )
        .groupBy(indicatorsTable.code);

      return rows.flatMap(({ code, updatedOn }) => (updatedOn ? [{ code, updatedOn }] : []));
    },
  };
}
