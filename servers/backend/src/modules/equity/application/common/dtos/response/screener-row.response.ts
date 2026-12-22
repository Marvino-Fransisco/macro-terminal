import type { PriceResponse } from "./price.response";
import type { ShareValuationResponse } from "./share-valuation.response";

export type ScreenerRowResponse = {
  readonly ticker: string;
  readonly yearEnd: string | null;
  readonly revenueGrowth: number | null;
  readonly grossMargin: number | null;
  readonly netMargin: number | null;
  readonly returnOnEquity: number | null;
  readonly debtToEquity: number | null;
  readonly valuation: ShareValuationResponse;
  readonly price: PriceResponse;
};
