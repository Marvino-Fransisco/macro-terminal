import { apiRequest } from "@/modules/backend";
import type { Currency, History } from "./types";

const YEARS = 5;

type RateCode = "CENTRAL_BANK_RATE" | "GOV_YIELD_10Y";

export async function getRateHistory({ iso3, currency }: Currency, code: RateCode) {
  const start = new Date();

  start.setUTCFullYear(start.getUTCFullYear() - YEARS);

  const country = code === "CENTRAL_BANK_RATE" && currency === "EUR" ? "EMU" : iso3;
  const query = new URLSearchParams({ code, from: start.toISOString().slice(0, 10) });
  const { observations } = await apiRequest<History>(`/macro/terminal/${country}/history?${query.toString()}`);

  return observations.map(({ periodDate, value }) => ({ date: periodDate, value }));
}
