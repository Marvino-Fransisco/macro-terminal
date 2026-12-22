import type { AuctionsResponse } from "../../application/common/dtos/response/auctions.response";
import type { PriceMoveResponse } from "../../application/common/dtos/response/price-move.response";
import type { GaugeResponse } from "../../application/common/dtos/response/gauge.response";

export interface MacroMarkets {
  getMarketWeatherAsync(market: string, signal?: AbortSignal): Promise<GaugeResponse>;
  getPriceMovesAsync(group: string, signal?: AbortSignal): Promise<PriceMoveResponse[]>;
  listAuctionsAsync(signal?: AbortSignal): Promise<AuctionsResponse>;
}
