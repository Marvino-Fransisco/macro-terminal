import type { VintagesCriteria } from "../../../../application/common/dtos/query/vintages.criteria";
import { asc, eq } from "drizzle-orm";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import type { Database } from "@/platform/persistence/postgres/postgres.connection";
import { getConnection } from "@/platform/persistence/drizzle-unit-of-work";
import type { Observation } from "../../../../domain/observations/observation.entity";
import { observationsTable } from "../../observations/configurations/observation.schema";

export function createVintagesQuery(db: Database): Query<VintagesCriteria, Observation[]> {
  return {
    async executeAsync({ seriesId }) {
      return getConnection(db)
        .select()
        .from(observationsTable)
        .where(eq(observationsTable.seriesId, seriesId))
        .orderBy(observationsTable.periodDate, asc(observationsTable.realtimeStart));
    },
  };
}
