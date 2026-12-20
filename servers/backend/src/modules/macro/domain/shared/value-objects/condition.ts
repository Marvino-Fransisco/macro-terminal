import type { Point } from "./point";
import type { ConditionState } from "../enumerations/condition-state";

export type LatestPoints = ReadonlyMap<string, Point>;
export type Range = { readonly atLeast?: number; readonly below?: number };
export type Condition = Range & { readonly code: string };

export const isWithin = (
  value: number,
  { atLeast = -Infinity, below = Infinity }: Range,
): boolean => value >= atLeast && value < below;

export function evaluateConditions(
  conditions: readonly Condition[],
  latest: LatestPoints,
): ConditionState {
  if (conditions.length === 0) {
    return "judgement";
  }

  const results = conditions.map((condition) => {
    const point = latest.get(condition.code);

    return point && isWithin(point.value, condition);
  });

  if (results.includes(false)) {
    return "unmet";
  }

  return results.includes(undefined) ? "no-data" : "met";
}
