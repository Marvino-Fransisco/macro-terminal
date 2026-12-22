import { apiRequest } from "@/modules/backend";
import type { CurrencyPair } from "./types";

export const getCurrencyPair = (base: string, quote: string) =>
  apiRequest<CurrencyPair>(`/macro/currencies/${encodeURIComponent(base)}/${encodeURIComponent(quote)}`);
