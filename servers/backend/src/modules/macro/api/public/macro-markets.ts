import type { FxRateResponse } from "../../application/common/dtos/response/fx-rate.response";
import type { GaugeResponse } from "../../application/common/dtos/response/gauge.response";

export interface MacroMarkets {
  getMarketWeatherAsync(market: string, signal?: AbortSignal): Promise<GaugeResponse>;
  getFxRatesAsync(signal?: AbortSignal): Promise<FxRateResponse[]>;
}
