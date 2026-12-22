import { check, date, doublePrecision, index, jsonb, text, varchar } from "drizzle-orm/pg-core";
import { sql } from "drizzle-orm";
import { entity } from "@/platform/persistence/configurations/entity.schema";
import {
  MAX_NOTE_LENGTH,
  MAX_OWNER_ID_LENGTH,
  MAX_SYMBOL_LENGTH,
} from "../../../../domain/shared/constants/limits";
import type { TradeSide } from "../../../../domain/trades/enumerations/trade-side";
import type { TradeConditions } from "../../../../domain/trades/value-objects/trade-conditions";
import type { Price } from "../../../../domain/trades/value-objects/price";
import { workspaceSchema } from "../../configurations/workspace.schema";

const DAY = { mode: "string" } as const;

export const tradesTable = workspaceSchema.table(
  "trades",
  {
    ...entity,
    ownerId: varchar({ length: MAX_OWNER_ID_LENGTH }).notNull(),
    symbol: varchar({ length: MAX_SYMBOL_LENGTH }).notNull(),
    side: text().$type<TradeSide>().notNull(),
    quantity: doublePrecision().notNull(),
    entryPrice: doublePrecision().$type<Price>().notNull(),
    enteredOn: date(DAY).notNull(),
    exitPrice: doublePrecision().$type<Price>(),
    exitedOn: date(DAY),
    note: varchar({ length: MAX_NOTE_LENGTH }),
    conditions: jsonb().$type<TradeConditions>(),
  },
  (table) => [
    index("ix_trades_owner_id").on(table.ownerId),
    check("ck_trades_side", sql`${table.side} in ('long', 'short')`),
    check("ck_trades_amounts", sql`${table.quantity} > 0 and ${table.entryPrice} > 0`),
  ],
);
