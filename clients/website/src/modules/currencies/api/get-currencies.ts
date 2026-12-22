import { apiRequest } from "@/modules/backend";
import type { Currency } from "./types";

export const getCurrencies = async () => (await apiRequest<{ currencies: Currency[] }>("/macro/currencies")).currencies;
