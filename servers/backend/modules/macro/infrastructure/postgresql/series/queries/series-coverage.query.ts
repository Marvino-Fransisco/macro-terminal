import { and, eq, sql } from "drizzle-orm";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import type { Database } from "@/platform/persistence/supabase/supabase.connection";
import { getConnection } from "@/platform/persistence/drizzle-unit-of-work";
import type { CoverageCriteria } from "../../../../application/common/dtos/query/coverage.criteria";
import type { CoverageRowModel } from "../../../../application/common/dtos/result/coverage-row.model";
import { countriesTable } from "../../countries/configurations/country.schema";
import { indicatorsTable } from "../../indicators/configurations/indicator.schema";
import { observationsTable } from "../../observations/configurations/observation.schema";
import { seriesTable } from "../../series/configurations/series.schema";

export function createSeriesCoverageQuery(db: Database): Query<CoverageCriteria, CoverageRowModel[]> {
  return {
    async executeAsync({ publicOnly }) {
      return getConnection(db)
        .select({
          countryIso3: countriesTable.iso3,
          indicatorCode: indicatorsTable.code,
          provider: seriesTable.provider,
          frequency: seriesTable.frequency,
          latestPeriod: sql<
            string | null
          >`max(${observationsTable.periodDate})::text`,
          periods: sql<number>`count(distinct ${observationsTable.periodDate})::int`,
        })
        .from(seriesTable)
        .innerJoin(countriesTable, eq(countriesTable.id, seriesTable.countryId))
        .innerJoin(
          indicatorsTable,
          eq(indicatorsTable.id, seriesTable.indicatorId),
        )
        .leftJoin(
          observationsTable,
          eq(observationsTable.seriesId, seriesTable.id),
        )
        .where(
          and(
            eq(seriesTable.isActive, true),
            publicOnly ? eq(seriesTable.redistributable, true) : undefined,
          ),
        )
        .groupBy(seriesTable.id, countriesTable.id, indicatorsTable.id);
    },
  };
}
