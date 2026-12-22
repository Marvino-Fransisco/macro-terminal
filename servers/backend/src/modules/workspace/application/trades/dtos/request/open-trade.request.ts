import type { TradeConditionsRequest } from "./trade-conditions.request";

export type OpenTradeRequest = {
  readonly ownerId: string;
  readonly symbol: string;
  readonly side: string;
  readonly quantity: number;
  readonly entryPrice: number;
  readonly enteredOn: string;
  readonly note?: string | null | undefined;
  readonly conditions?: TradeConditionsRequest | null | undefined;
};
