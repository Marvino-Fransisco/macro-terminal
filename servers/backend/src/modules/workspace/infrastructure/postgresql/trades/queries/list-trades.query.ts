import { desc, eq } from "drizzle-orm";
import type { Database } from "@/platform/persistence/postgres/postgres.connection";
import { getConnection } from "@/platform/persistence/drizzle-unit-of-work";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import type { ListTradesCriteria } from "../../../../application/trades/dtos/query/list-trades.criteria";
import type { TradeResult } from "../../../../application/trades/dtos/result/trade.result";
import { tradesTable } from "../configurations/trade.schema";

export function createListTradesQuery(db: Database): Query<ListTradesCriteria, TradeResult[]> {
  return {
    async executeAsync({ ownerId, limit }) {
      return getConnection(db)
        .select({
          id: tradesTable.id,
          symbol: tradesTable.symbol,
          side: tradesTable.side,
          quantity: tradesTable.quantity,
          entryPrice: tradesTable.entryPrice,
          enteredOn: tradesTable.enteredOn,
          exitPrice: tradesTable.exitPrice,
          exitedOn: tradesTable.exitedOn,
          note: tradesTable.note,
          conditions: tradesTable.conditions,
        })
        .from(tradesTable)
        .where(eq(tradesTable.ownerId, ownerId))
        .orderBy(desc(tradesTable.enteredOn), desc(tradesTable.createdAt))
        .limit(limit);
    },
  };
}
