import { apiRequest } from "@/modules/backend";
import type { Gauge } from "@/modules/macro";
import type { Auctions, FxRate } from "./types";

export const getMarketWeather = (market: "gold" | "dollar" | "bonds") =>
  apiRequest<Gauge>(`/macro/market-weather/${market}`);
export const getFxRates = () => apiRequest<FxRate[]>("/macro/fx-rates");
export const getAuctions = () => apiRequest<Auctions>("/macro/auctions");
