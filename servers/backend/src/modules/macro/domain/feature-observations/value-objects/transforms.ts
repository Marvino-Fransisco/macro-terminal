import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { FeatureError } from "../errors/feature.error";
import type { Frequency } from "../../shared/enumerations/frequency";
import type { Point } from "../../shared/value-objects/point";
import { CHANGES } from "../constants/feature-parameters";
import { difference, growth, yoy } from "./growth";
import { movingAverage, percentile, zscore } from "./rolling";

type Windowed = (points: readonly Point[], frequency: Frequency, window: number) => Point[];

const windowedFeatures: ReadonlyMap<string | undefined, Windowed> = new Map<string, Windowed>([
  ["diff", difference],
  ["ma", (points, _frequency, window) => movingAverage(points, window)],
  ["zscore", (points, _frequency, window) => zscore(points, window)],
  ["annualized", (points, frequency, window) => growth(points, frequency, window, true)],
]);

export function transform(
  points: readonly Point[],
  frequency: Frequency,
  feature: string,
): Point[] {
  if (feature === "yoy") {
    return yoy(points, frequency);
  }

  if (feature === "percentile") {
    return percentile(points);
  }

  const changes = CHANGES[frequency] ?? {};
  const change = Object.hasOwn(changes, feature) ? changes[feature] : undefined;

  if (change) {
    return growth(points, frequency, change.lag, change.annualize);
  }

  const [, kind, size] = /^(diff|ma|zscore|annualized)_(\d{1,4})$/.exec(feature) ?? [];
  const compute = windowedFeatures.get(kind);
  const window = Number(size);

  if (!compute || window === 0) {
    throw new ErrorException(FeatureError.unsupported).with({ feature, frequency });
  }

  return compute(points, frequency, window);
}

export function applyFeature(
  points: readonly Point[],
  frequency: Frequency,
  feature?: string,
): Point[] {
  return feature ? transform(points, frequency, feature) : [...points];
}
