import { apiRequest } from "@/modules/backend";
import type { Gauge } from "@/modules/macro";
import type { Auctions, PriceMove } from "./types";

type Market = "gold" | "dollar" | "bonds" | "oil" | "crypto";
type PriceGroup = "fx" | "energy" | "crypto";

export const getMarketWeather = (market: Market) => apiRequest<Gauge>(`/macro/market-weather/${market}`);
export const getPriceMoves = (group: PriceGroup) =>
  apiRequest<PriceMove[]>(`/macro/price-moves/${group}`).catch(() => []);
export const getAuctions = () => apiRequest<Auctions>("/macro/auctions");
