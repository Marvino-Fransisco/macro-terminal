import { apiRequest } from "@/modules/backend";
import { getIndicators, metricPath, type Gauge } from "@/modules/macro";
import { getPrices, PRICE_PREFIX, stockPath } from "@/modules/prices";
import { getProfile } from "./get-profile";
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
  const [groups, gauges, shares] = await Promise.all([
    getIndicators().catch(() => []),
    getGauges(),
    getProfile()
      .then(({ watchlist }) => getPrices(watchlist))
      .catch(() => ({ prices: [] })),
  ]);

  const prices = shares.prices.map(({ ticker, price, day }) => ({
    target: `${PRICE_PREFIX}${ticker}`,
    name: `${ticker} share price`,
    group: "Watchlist prices",
    value: price,
    unit: "$",
    decimals: 2,
    date: day,
    href: stockPath(ticker),
  }));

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

  return [...scores, ...prices, ...indicators];
}
