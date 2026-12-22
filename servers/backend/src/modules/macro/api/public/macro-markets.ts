import type { AuctionsResponse } from "../../application/common/dtos/response/auctions.response";
import type { FxRateResponse } from "../../application/common/dtos/response/fx-rate.response";
import type { GaugeResponse } from "../../application/common/dtos/response/gauge.response";

export interface MacroMarkets {
  getMarketWeatherAsync(market: string, signal?: AbortSignal): Promise<GaugeResponse>;
  getFxRatesAsync(signal?: AbortSignal): Promise<FxRateResponse[]>;
  listAuctionsAsync(signal?: AbortSignal): Promise<AuctionsResponse>;
}
