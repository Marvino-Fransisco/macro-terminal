import { apiRequest } from "@/modules/backend";
import type { Gauge } from "@/modules/macro";
import type { MarketMood } from "./types";

export const getValuation = () => apiRequest<Gauge>("/macro/valuation");
export const getMarketMood = () => apiRequest<MarketMood>("/macro/market-mood");
