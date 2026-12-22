import "server-only";
import { apiRequest } from "@/modules/backend";
import { formatValue, getPolicyStance, type Gauge } from "@/modules/macro";
import type { TradeConditions } from "./types";

type Playbook = { current: { value: number } | null };

export async function getConditions(): Promise<TradeConditions> {
  const [stance, weather, playbook] = await Promise.all([
    getPolicyStance().catch(() => null),
    apiRequest<Gauge>("/macro/stock-weather").catch(() => null),
    apiRequest<Playbook>("/macro/sector-playbook").catch(() => null),
  ]);

  return {
    policyLabel: stance?.gauge.band?.label ?? null,
    policyScore: stance?.gauge.score ?? null,
    weatherLabel: weather?.band?.label ?? null,
    weatherScore: weather?.score ?? null,
    regime: playbook?.current ? formatValue(playbook.current.value, { unit: "regime", decimals: 0 }) : null,
  };
}
