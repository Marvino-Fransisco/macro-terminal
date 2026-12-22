import type { Point } from "../../../../domain/shared/value-objects/point";

export type StrengthFactorResponse = {
  readonly key: string;
  readonly name: string;
  readonly unit: string;
  readonly decimals: number;
  readonly weight: number;
  readonly reason: string;
  readonly latest: Point | null;
  readonly percentile: number | null;
};
