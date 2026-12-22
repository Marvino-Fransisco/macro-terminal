import type { GaugeResponse } from "../../application/common/dtos/response/gauge.response";
import type { MarketMoodResponse } from "../../application/common/dtos/response/market-mood.response";
import type { ReleaseReactionsResponse } from "../../application/common/dtos/response/release-reactions.response";
import type { SectorPlaybookResponse } from "../../application/common/dtos/response/sector-playbook.response";

export interface MacroStocks {
  getStockWeatherAsync(signal?: AbortSignal): Promise<GaugeResponse>;
  getValuationAsync(signal?: AbortSignal): Promise<GaugeResponse>;
  getMarketMoodAsync(signal?: AbortSignal): Promise<MarketMoodResponse>;
  getSectorPlaybookAsync(signal?: AbortSignal): Promise<SectorPlaybookResponse>;
  getReleaseReactionsAsync(signal?: AbortSignal): Promise<ReleaseReactionsResponse>;
}
