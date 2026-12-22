import {
  ECONOMY_METRICS,
  FULL_SCORE,
  MIN_COMPARED_ECONOMIES,
  MIN_COVERED_WEIGHT,
  TIE_WEIGHT,
} from "../constants/economy-metrics";
import type { Point } from "../../shared/value-objects/point";
import { measure, type EconomyMetric, type EconomyReadings } from "./economy-metric";

export type StrengthFactor = {
  readonly metric: EconomyMetric;
  readonly point: Point | null;
  readonly percentile: number | null;
};

export type Strength = {
  readonly score: number | null;
  readonly factors: readonly StrengthFactor[];
};

function percentileOf(merit: number, sample: readonly number[]): number | null {
  if (sample.length < MIN_COMPARED_ECONOMIES) {
    return null;
  }

  const below = sample.filter((other) => other < merit).length;
  const tied = sample.filter((other) => other === merit).length;

  return (FULL_SCORE * (below + tied * TIE_WEIGHT)) / sample.length;
}

function toFactor(
  metric: EconomyMetric,
  readings: EconomyReadings,
  universe: readonly EconomyReadings[],
): StrengthFactor {
  const point = measure(metric, readings) ?? null;

  const sample = universe.flatMap((other) => {
    const measured = measure(metric, other);

    return measured ? [metric.merit(measured.value)] : [];
  });

  return { metric, point, percentile: point && percentileOf(metric.merit(point.value), sample) };
}

export function scoreEconomy(
  readings: EconomyReadings,
  universe: readonly EconomyReadings[],
): Strength {
  const factors = ECONOMY_METRICS.map((metric) => toFactor(metric, readings, universe));

  const { covered, total } = factors.reduce(
    (sum, { metric: { weight }, percentile }) =>
      percentile === null
        ? sum
        : { covered: sum.covered + weight, total: sum.total + weight * percentile },
    { covered: 0, total: 0 },
  );

  return { score: covered < MIN_COVERED_WEIGHT ? null : Math.round(total / covered), factors };
}
