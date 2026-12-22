import { apiRequest } from "@/modules/backend";
import type { Prices } from "./types";

const NONE: Prices = { isConnected: true, prices: [] };

export const getPrices = (tickers: string[]): Promise<Prices> =>
  tickers.length > 0
    ? apiRequest<Prices>(`/equity/prices?${new URLSearchParams({ tickers: tickers.join(",") }).toString()}`).catch(
        () => ({ isConnected: false, prices: [] }),
      )
    : Promise.resolve(NONE);
