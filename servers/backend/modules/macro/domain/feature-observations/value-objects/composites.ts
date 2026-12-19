import {
  INFLATION_TARGET,
  NEUTRAL_RATE,
  PAYROLLS_WINDOW,
  REGIMES,
  SAHM_AVERAGE_LAGS,
  SAHM_LOOKBACK_MONTHS,
  TAYLOR_WEIGHT,
} from "../constants/feature-parameters";
import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { FeatureError } from "../errors/feature.error";
import type { Point } from "../../shared/value-objects/point";
import { asOf, lagged, sortedPoints } from "./alignment";
import { mean, movingAverage } from "./rolling";

export function combine(inputs: readonly Point[][], compute: (values: number[]) => number | undefined): Point[] {
  if (inputs.length === 0 || inputs.some((input) => input.length === 0)) {
    return [];
  }
  const sorted = inputs.map(sortedPoints);
  const dates = [...new Set(sorted.flatMap((points) => points.map((p) => p.periodDate)))].sort();
  return dates.flatMap((periodDate) => {
    const points = sorted.map((input) => asOf(input, periodDate));
    if (points.some((p) => !p)) {
      return [];
    }
    const value = compute(points.map((p) => p!.value));
    return value !== undefined && Number.isFinite(value) ? [{ periodDate, value }] : [];
  });
}

export function spread(left: Point[], right: Point[]): Point[] {
  return combine([left, right], ([a, b]) => a! - b!);
}

function previousMonths(points: readonly Point[], point: Point, count: number): Point[] | undefined {
  const previous = Array.from({ length: count }, (_, index) => lagged(points, point, "monthly", index + 1)).filter(
    (item) => item !== undefined,
  );
  return previous.length === count ? previous : undefined;
}

export function sahm(input: Point[]): Point[] {
  const points = sortedPoints(input);
  const averages = points.flatMap((point) => {
    const previous = previousMonths(points, point, SAHM_AVERAGE_LAGS);
    return previous
      ? [{ periodDate: point.periodDate, value: mean([point, ...previous].map((item) => item.value)) }]
      : [];
  });
  return averages.flatMap((point) => {
    const previous = previousMonths(averages, point, SAHM_LOOKBACK_MONTHS);
    return previous
      ? [{ periodDate: point.periodDate, value: point.value - Math.min(...previous.map((item) => item.value)) }]
      : [];
  });
}

export function payrollsChange(input: Point[]): Point[] {
  const points = sortedPoints(input);
  const changes = points.flatMap((point) =>
    (previousMonths(points, point, 1) ?? []).map((prior) => ({
      periodDate: point.periodDate,
      value: point.value - prior.value,
    })),
  );
  return movingAverage(changes, PAYROLLS_WINDOW).filter((point) => previousMonths(changes, point, PAYROLLS_WINDOW - 1));
}

export function taylorRate(inflation: number, outputGap: number): number {
  return NEUTRAL_RATE + inflation + TAYLOR_WEIGHT * (inflation - INFLATION_TARGET) + TAYLOR_WEIGHT * outputGap;
}

export function regime(growthImpulse: number, inflationImpulse: number): number {
  if (growthImpulse >= 0) {
    return inflationImpulse >= 0 ? REGIMES.growthUpInflationUp : REGIMES.growthUpInflationDown;
  }
  return inflationImpulse >= 0 ? REGIMES.growthDownInflationUp : REGIMES.growthDownInflationDown;
}

export function usdBillions(points: Point[], unit: string): Point[] {
  const normalized = unit.trim().toLowerCase().replaceAll("u.s.", "us");
  const scales: Record<string, number> = {
    "billions of us dollars": 1,
    "usd billions": 1,
    "millions of us dollars": 0.001,
    "us dollars": 1e-9,
    usd: 1e-9,
  };
  const scale = scales[normalized];
  if (scale === undefined) {
    throw new ErrorException(FeatureError.unsupportedUnit).with({ unit });
  }
  return points.map((point) => ({ ...point, value: point.value * scale }));
}
