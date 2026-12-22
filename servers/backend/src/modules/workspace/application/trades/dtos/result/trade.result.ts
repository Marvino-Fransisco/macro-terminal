import type { TradeSide } from "../../../../domain/trades/enumerations/trade-side";
import type { TradeConditions } from "../../../../domain/trades/value-objects/trade-conditions";

export type TradeResult = {
  readonly id: string;
  readonly symbol: string;
  readonly side: TradeSide;
  readonly quantity: number;
  readonly entryPrice: number;
  readonly enteredOn: string;
  readonly exitPrice: number | null;
  readonly exitedOn: string | null;
  readonly note: string | null;
  readonly conditions: TradeConditions | null;
};
