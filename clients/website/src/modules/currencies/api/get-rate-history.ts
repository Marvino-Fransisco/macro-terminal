import { apiRequest } from "@/modules/backend";
import type { Currency, History } from "./types";

const YEARS = 5;

export async function getRateHistory({ iso3, currency }: Currency) {
  const start = new Date();

  start.setUTCFullYear(start.getUTCFullYear() - YEARS);

  const country = currency === "EUR" ? "EMU" : iso3;
  const query = new URLSearchParams({ code: "CENTRAL_BANK_RATE", from: start.toISOString().slice(0, 10) });
  const { observations } = await apiRequest<History>(`/macro/terminal/${country}/history?${query.toString()}`);

  return observations.map(({ periodDate, value }) => ({ date: periodDate, value }));
}
