import type { FindIndicatorCriteria } from "../../../../application/common/dtos/query/find-indicator.criteria";
import { eq } from "drizzle-orm";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import type { Database } from "@/platform/persistence/supabase/supabase.connection";
import { getConnection } from "@/platform/persistence/drizzle-unit-of-work";
import type { Indicator } from "../../../../domain/indicators/indicator.entity";
import { indicatorsTable } from "../../indicators/configurations/indicator.schema";

export function createFindIndicatorQuery(
  db: Database,
): Query<FindIndicatorCriteria, Indicator | undefined> {
  return {
    async executeAsync({ code }) {
      const [indicator] = await getConnection(db)
        .select()
        .from(indicatorsTable)
        .where(eq(indicatorsTable.code, code));

      return indicator;
    },
  };
}
