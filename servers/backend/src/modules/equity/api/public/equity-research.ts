import type { CompanyResponse } from "../../application/common/dtos/response/company.response";
import type { EarningsResponse } from "../../application/common/dtos/response/earnings.response";
import type { FundHoldingsResponse } from "../../application/common/dtos/response/fund-holdings.response";
import type { FundResponse } from "../../application/common/dtos/response/fund.response";
import type { InsiderTradesResponse } from "../../application/common/dtos/response/insider-trades.response";
import type { PricesResponse } from "../../application/common/dtos/response/prices.response";
import type { ScreenerResponse } from "../../application/common/dtos/response/screener.response";

export interface EquityResearch {
  getCompanyAsync(ticker: string, signal?: AbortSignal): Promise<CompanyResponse>;
  listEarningsAsync(tickers: string, signal?: AbortSignal): Promise<EarningsResponse[]>;
  listInsiderTradesAsync(ticker: string, signal?: AbortSignal): Promise<InsiderTradesResponse>;
  listFundsAsync(signal?: AbortSignal): Promise<FundResponse[]>;
  getFundHoldingsAsync(id: string, signal?: AbortSignal): Promise<FundHoldingsResponse>;
  listPricesAsync(tickers: string, signal?: AbortSignal): Promise<PricesResponse>;
  getScreenerAsync(signal?: AbortSignal): Promise<ScreenerResponse>;
}
