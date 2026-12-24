import type { Database } from "@/platform/persistence/postgres/postgres.connection";
import { getConnection } from "@/platform/persistence/drizzle-unit-of-work";
import type { IndicatorRepository } from "../../../../domain/indicators/indicator-repository";
import { indicatorsTable } from "../configurations/indicator.schema";

export function createIndicatorRepository(db: Database): IndicatorRepository {
  return {
    async addAsync(indicators) {
      await getConnection(db)
        .insert(indicatorsTable)
        .values([...indicators])
        .onConflictDoNothing();
    },
  };
}
