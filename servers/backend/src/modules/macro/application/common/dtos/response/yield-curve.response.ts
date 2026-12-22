import type { YieldCurveLineResponse } from "./yield-curve-line.response";

export type YieldCurveResponse = {
  readonly lines: readonly YieldCurveLineResponse[];
};
