import { apiRequest } from "@/modules/backend";
import type { Company, Earnings, Fund, FundHoldings, InsiderTrades, Screener } from "./types";

const path = (ticker: string) => `/equity/companies/${encodeURIComponent(ticker)}`;

export const getCompany = (ticker: string) => apiRequest<Company>(path(ticker));
export const getInsiderTrades = (ticker: string) => apiRequest<InsiderTrades>(`${path(ticker)}/insider-trades`);
export const getScreener = () => apiRequest<Screener>("/equity/screener");
export const getFunds = () => apiRequest<Fund[]>("/equity/funds");
export const getFundHoldings = (id: string) => apiRequest<FundHoldings>(`/equity/funds/${encodeURIComponent(id)}`);

export const getEarnings = (tickers: string[]) =>
  tickers.length > 0
    ? apiRequest<Earnings[]>(`/equity/earnings?${new URLSearchParams({ tickers: tickers.join(",") }).toString()}`)
    : Promise.resolve([]);
