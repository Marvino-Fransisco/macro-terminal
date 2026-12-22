import type { InsiderSummary } from "../../../../domain/shared/value-objects/insider-trade";
import type { InsiderTradeResponse } from "./insider-trade.response";

export type InsiderTradesResponse = {
  readonly isAvailable: boolean;
  readonly reports: number;
  readonly summary: InsiderSummary;
  readonly trades: readonly InsiderTradeResponse[];
  readonly url: string;
};
