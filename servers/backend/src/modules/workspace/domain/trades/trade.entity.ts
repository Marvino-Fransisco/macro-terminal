import type { BaseEntity } from "@/shared-kernel/domain/entities/base-entity";
import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { createNote } from "../shared/value-objects/note";
import { createOwnerId } from "../shared/value-objects/owner-id";
import { createTickerSymbol } from "../shared/value-objects/ticker-symbol";
import { PERCENT } from "./constants/trade";
import type { TradeSide } from "./enumerations/trade-side";
import { TradeError } from "./errors/trade.error";
import { createAmount } from "./value-objects/amount";
import { createPrice, type Price } from "./value-objects/price";
import { createTradeConditions, type TradeConditions } from "./value-objects/trade-conditions";
import { createTradeDay } from "./value-objects/trade-day";
import { createTradeSide } from "./value-objects/trade-side";

export type TradeDraft = {
  readonly symbol: string;
  readonly side: string;
  readonly quantity: number;
  readonly entryLevel: number;
  readonly enteredOn: string;
  readonly note?: string | null | undefined;
  readonly conditions?: TradeConditions | null | undefined;
};

export type Trade = BaseEntity & {
  readonly ownerId: string;
  readonly symbol: string;
  readonly side: TradeSide;
  readonly quantity: number;
  readonly entryPrice: Price;
  readonly enteredOn: string;
  readonly exitPrice: Price | null;
  readonly exitedOn: string | null;
  readonly note: string | null;
  readonly conditions: TradeConditions | null;
};

export function createTrade(id: string, ownerId: string, draft: TradeDraft, now: Date): Trade {
  return {
    id,
    createdAt: now,
    updatedAt: now,
    deletedAt: null,
    ownerId: createOwnerId(ownerId),
    symbol: createTickerSymbol(draft.symbol),
    side: createTradeSide(draft.side),
    quantity: createAmount(draft.quantity),
    entryPrice: createPrice(draft.entryLevel),
    enteredOn: createTradeDay(draft.enteredOn),
    note: createNote(draft.note),
    conditions: draft.conditions ? createTradeConditions(draft.conditions) : null,
    exitPrice: null,
    exitedOn: null,
  };
}

export function closeTrade(trade: Trade, exitLevel: number, exitedOn: string, now: Date): Trade {
  const day = createTradeDay(exitedOn);

  if (trade.exitPrice !== null) {
    throw new ErrorException(TradeError.alreadyClosed);
  }

  if (day < trade.enteredOn) {
    throw new ErrorException(TradeError.exitBeforeEntry);
  }

  return { ...trade, updatedAt: now, exitPrice: createPrice(exitLevel), exitedOn: day };
}

export function tradeReturn(side: string, entry: number, exit: number | null): number | null {
  if (exit === null) {
    return null;
  }

  const change = PERCENT * (exit / entry - 1);

  return side === "long" ? change : -change;
}
