import type { PriceBar } from "../../../../domain/shared/value-objects/price-bar";

export interface PriceSource {
  listBarsAsync(ticker: string, signal?: AbortSignal): Promise<readonly PriceBar[]>;
}
