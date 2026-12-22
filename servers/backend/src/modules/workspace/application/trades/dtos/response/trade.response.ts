import type { TradeConditions } from "../../../../domain/trades/value-objects/trade-conditions";

export type TradeResponse = {
  readonly id: string;
  readonly symbol: string;
  readonly side: string;
  readonly quantity: number;
  readonly entryPrice: number;
  readonly enteredOn: string;
  readonly exitPrice: number | null;
  readonly exitedOn: string | null;
  readonly note: string | null;
  readonly conditions: TradeConditions | null;
  readonly returnPercent: number | null;
};
