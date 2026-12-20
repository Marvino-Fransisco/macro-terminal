import { sql } from "drizzle-orm";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import type { Database } from "@/platform/persistence/supabase/supabase.connection";
import { getConnection } from "@/platform/persistence/drizzle-unit-of-work";
import type { ProviderFailureModel } from "../../../../application/common/dtos/result/provider-failure.model";
import { PROVIDER_FAILURES_SQL } from "../sql/provider-failures";

export function createProviderFailuresQuery(db: Database): Query<void, ProviderFailureModel[]> {
  return {
    async executeAsync() {
      const rows = await getConnection(db).execute(sql.raw(PROVIDER_FAILURES_SQL));

      return rows.map((row) => ({
        provider: String(row.provider),
        seriesId: String(row.seriesId),
        consecutiveFailures: Number(row.consecutiveFailures),
      }));
    },
  };
}
