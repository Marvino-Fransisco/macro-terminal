import { eq } from "drizzle-orm";
import type { Database } from "@/platform/persistence/postgres/postgres.connection";
import { getConnection } from "@/platform/persistence/drizzle-unit-of-work";
import type { TradeRepository } from "../../../../domain/trades/trade-repository";
import { tradesTable } from "../configurations/trade.schema";

export function createTradeRepository(db: Database): TradeRepository {
  return {
    async getByIdAsync(id) {
      const [trade] = await getConnection(db)
        .select()
        .from(tradesTable)
        .where(eq(tradesTable.id, id));

      return trade;
    },

    async addAsync(trade) {
      await getConnection(db).insert(tradesTable).values(trade);
    },

    async saveAsync(trade) {
      await getConnection(db).update(tradesTable).set(trade).where(eq(tradesTable.id, trade.id));
    },

    async removeAsync(trade) {
      await getConnection(db).delete(tradesTable).where(eq(tradesTable.id, trade.id));
    },
  };
}
