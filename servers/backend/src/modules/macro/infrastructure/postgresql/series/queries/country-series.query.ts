import { and, asc, eq } from "drizzle-orm";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import type { Database } from "@/platform/persistence/supabase/supabase.connection";
import { getConnection } from "@/platform/persistence/drizzle-unit-of-work";
import type { Series } from "../../../../domain/series/series.entity";
import type { CountrySeriesCriteria } from "../../../../application/common/dtos/query/country-series.criteria";
import { seriesTable } from "../../series/configurations/series.schema";

export function createCountrySeriesQuery(db: Database): Query<CountrySeriesCriteria, Series[]> {
  return {
    async executeAsync({ countryId, publicOnly }) {
      return getConnection(db)
        .select()
        .from(seriesTable)
        .where(
          and(
            eq(seriesTable.countryId, countryId),
            eq(seriesTable.isActive, true),
            publicOnly ? eq(seriesTable.redistributable, true) : undefined,
          ),
        )
        .orderBy(asc(seriesTable.priority), asc(seriesTable.id));
    },
  };
}
