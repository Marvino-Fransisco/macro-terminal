import { apiRequest } from "@/modules/backend";
import { getIndicators, metricPath, type Gauge } from "@/modules/macro";
import { GAUGE_PREFIX, GAUGES } from "../lib/gauges";
import type { GaugeReading, Reading } from "./types";

export const getGauges = (): Promise<GaugeReading[]> =>
  Promise.all(
    GAUGES.map(async ({ key, name, href, path, isNested }) => {
      try {
        const body = await apiRequest<Gauge | { gauge: Gauge }>(path);

        return { key, name, href, gauge: isNested && "gauge" in body ? body.gauge : (body as Gauge) };
      } catch {
        return { key, name, href, gauge: null };
      }
    }),
  );

export async function getReadings(): Promise<Reading[]> {
  const [groups, gauges] = await Promise.all([getIndicators().catch(() => []), getGauges()]);

  const scores = gauges.map(({ key, name, href, gauge }) => ({
    target: `${GAUGE_PREFIX}${key}`,
    name: `${name} score`,
    group: "Scores",
    value: gauge?.score ?? null,
    unit: "",
    decimals: 0,
    date: null,
    href,
  }));

  const indicators = groups.flatMap(({ name: group, indicators: rows }) =>
    rows.map(({ code, name, unit, decimals, latest }) => ({
      target: code,
      name,
      group,
      value: latest?.value ?? null,
      unit,
      decimals,
      date: latest?.periodDate ?? null,
      href: metricPath(code),
    })),
  );

  return [...scores, ...indicators];
}
