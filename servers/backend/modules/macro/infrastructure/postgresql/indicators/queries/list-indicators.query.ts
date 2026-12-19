import { asc, sql } from "drizzle-orm";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import type { Database } from "@/platform/persistence/supabase/supabase.connection";
import { getConnection } from "@/platform/persistence/drizzle-unit-of-work";
import type { Indicator } from "../../../../domain/indicators/indicator.entity";
import type { IndicatorCriteria } from "../../../../application/common/dtos/query/indicator.criteria";
import { indicatorsTable } from "../../indicators/configurations/indicator.schema";

export function createListIndicatorsQuery(db: Database): Query<IndicatorCriteria, Indicator[]> {
  return {
    async executeAsync({ category }) {
      return getConnection(db)
        .select()
        .from(indicatorsTable)
        .where(category ? sql`${indicatorsTable.category}::text = ${category}` : undefined)
        .orderBy(asc(indicatorsTable.code));
    },
  };
}
