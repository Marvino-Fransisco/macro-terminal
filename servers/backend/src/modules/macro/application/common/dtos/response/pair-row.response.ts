import type { Point } from "../../../../domain/shared/value-objects/point";
import type { PairEdge } from "../../../../domain/countries/value-objects/pair-verdict";

export type PairRowResponse = {
  readonly key: string;
  readonly name: string;
  readonly unit: string;
  readonly decimals: number;
  readonly weight: number;
  readonly reason: string;
  readonly base: Point | null;
  readonly quote: Point | null;
  readonly edge: PairEdge;
};
