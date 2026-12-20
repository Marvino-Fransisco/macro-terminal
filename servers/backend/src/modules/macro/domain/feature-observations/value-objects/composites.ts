import {
  ALLOWED_MISSING_MONTHS,
  DOLLAR_INDEX_BASE,
  DOLLAR_INDEX_WEIGHTS,
  INFLATION_TARGET,
  MONTHLY,
  NEUTRAL_RATE,
  NEUTRAL_REAL_RATE,
  NORMAL_UNEMPLOYMENT,
  OKUN_FACTOR,
  PAYROLLS_WINDOW,
  REGIMES,
  SAHM_AVERAGE_LAGS,
  SAHM_LOOKBACK_MONTHS,
  TAYLOR_WEIGHT,
} from "../constants/feature-parameters";
import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { FeatureError } from "../errors/feature.error";
import type { Point } from "../../shared/value-objects/point";
import { asOf, lagDate, lagged, periodKey, sortedPoints } from "./alignment";
import { mean, movingAverage } from "./rolling";

export function combine(
  inputs: readonly Point[][],
  compute: (values: number[]) => number | undefined,
): Point[] {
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

function previousMonths(
  points: readonly Point[],
  point: Point,
  count: number,
  allowedMissing = 0,
): Point[] | undefined {
  const first = points[0];

  if (
    !first ||
    periodKey(first.periodDate, MONTHLY) >
      periodKey(lagDate(point.periodDate, MONTHLY, count), MONTHLY)
  ) {
    return undefined;
  }

  const previous = Array.from({ length: count }, (_, index) =>
    lagged(points, point, MONTHLY, index + 1),
  ).filter((item) => item !== undefined);

  return previous.length >= count - allowedMissing ? previous : undefined;
}

export function sahm(input: Point[]): Point[] {
  const points = sortedPoints(input);

  const averages = points.flatMap((point) => {
    const previous = previousMonths(points, point, SAHM_AVERAGE_LAGS, ALLOWED_MISSING_MONTHS);

    return previous
      ? [
          {
            periodDate: point.periodDate,
            value: mean([point, ...previous].map((item) => item.value)),
          },
        ]
      : [];
  });

  return averages.flatMap((point) => {
    const previous = previousMonths(averages, point, SAHM_LOOKBACK_MONTHS, ALLOWED_MISSING_MONTHS);

    return previous
      ? [
          {
            periodDate: point.periodDate,
            value: point.value - Math.min(...previous.map((item) => item.value)),
          },
        ]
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

  return movingAverage(changes, PAYROLLS_WINDOW).filter((point) =>
    previousMonths(changes, point, PAYROLLS_WINDOW - 1),
  );
}

export function taylorRate(inflation: number, outputGap: number): number {
  return (
    NEUTRAL_RATE +
    inflation +
    TAYLOR_WEIGHT * (inflation - INFLATION_TARGET) +
    TAYLOR_WEIGHT * outputGap
  );
}

export function taylorRateFromUnemployment(inflation: number, unemployment: number): number {
  const outputGap = OKUN_FACTOR * (NORMAL_UNEMPLOYMENT - unemployment);

  return (
    NEUTRAL_REAL_RATE +
    inflation +
    TAYLOR_WEIGHT * (inflation - INFLATION_TARGET) +
    TAYLOR_WEIGHT * outputGap
  );
}

export function dollarIndex(rates: readonly number[]): number | undefined {
  return rates.every((rate) => rate > 0)
    ? Object.values(DOLLAR_INDEX_WEIGHTS).reduce(
        (index, weight, position) => index * rates[position]! ** weight,
        DOLLAR_INDEX_BASE,
      )
    : undefined;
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
