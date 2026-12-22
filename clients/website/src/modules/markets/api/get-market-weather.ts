import { apiRequest } from "@/modules/backend";
import type { Gauge } from "@/modules/macro";
import type { FxRate } from "./types";

export const getMarketWeather = (market: "gold" | "dollar") => apiRequest<Gauge>(`/macro/market-weather/${market}`);
export const getFxRates = () => apiRequest<FxRate[]>("/macro/fx-rates");
