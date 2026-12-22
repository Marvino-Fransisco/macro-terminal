import type { Point } from "../../../../domain/shared/value-objects/point";

export type GaugePartResponse = {
  readonly key: string;
  readonly name: string;
  readonly code: string;
  readonly unit: string;
  readonly decimals: number;
  readonly weight: number;
  readonly point: Point | null;
  readonly vote: number | null;
  readonly reason: string | null;
};
