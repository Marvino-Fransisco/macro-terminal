import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import { CACHE_MS } from "../constants/world-bank";
import {
  worldBankObservationResponseSchema,
  type WorldBankObservationResponse,
} from "./dtos/response/world-bank-observation.response";
import type { createWorldBankClient } from "./world-bank-client";

export function createWorldBankObservationCache(
  client: ReturnType<typeof createWorldBankClient>,
  clock: Clock,
) {
  const entries = new Map<
    string,
    { readonly expires: number; readonly data: Promise<WorldBankObservationResponse[]> }
  >();

  return {
    async getAsync(indicator: string, years: string): Promise<WorldBankObservationResponse[]> {
      const key = `${indicator}:${years}`;
      const now = clock.now().getTime();
      const cached = entries.get(key);

      if (cached && cached.expires > now) {
        return cached.data;
      }

      const data = client
        .listAsync(`country/all/indicator/${encodeURIComponent(indicator)}`, { date: years })
        .then((rows) => rows.map((row) => worldBankObservationResponseSchema.parse(row)));

      entries.set(key, { expires: now + CACHE_MS, data });
      data.catch(() => entries.delete(key));

      return data;
    },
  };
}
