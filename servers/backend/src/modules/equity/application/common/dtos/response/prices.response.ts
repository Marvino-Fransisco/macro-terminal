import type { PriceResponse } from "./price.response";

export type PricesResponse = {
  readonly isConnected: boolean;
  readonly prices: readonly PriceResponse[];
};
