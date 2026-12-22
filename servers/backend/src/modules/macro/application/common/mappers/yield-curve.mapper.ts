import { YIELD_MATURITIES } from "../constants/yield-curve";
import type { YieldCurveLineResponse } from "../dtos/response/yield-curve-line.response";
import type { PanelPointModel } from "../dtos/result/panel-point.model";

export function toYieldCurveLineResponse(
  name: string,
  points: readonly PanelPointModel[],
): YieldCurveLineResponse {
  const dates = points.map(({ periodDate }) => periodDate).sort();

  return {
    name,
    asOf: dates.at(-1) ?? null,
    points: YIELD_MATURITIES.flatMap(({ code, maturity }) => {
      const point = points.find((item) => item.code === code);

      return point ? [{ maturity, value: point.value }] : [];
    }),
  };
}
