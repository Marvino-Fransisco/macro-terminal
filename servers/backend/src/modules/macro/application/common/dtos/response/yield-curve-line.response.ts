import type { YieldPointResponse } from "./yield-point.response";

export type YieldCurveLineResponse = {
  readonly name: string;
  readonly asOf: string | null;
  readonly points: readonly YieldPointResponse[];
};
