import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import { createCountryIso3 } from "@/shared-kernel/domain/value-objects/country-iso3";
import { daysBefore, toPeriodDate } from "../../../domain/shared/value-objects/period-date";
import { YIELD_CODES, YIELD_LINES } from "../../common/constants/yield-curve";
import type { PanelPointsCriteria } from "../../common/dtos/query/panel-points.criteria";
import type { YieldCurveResponse } from "../../common/dtos/response/yield-curve.response";
import type { PanelPointModel } from "../../common/dtos/result/panel-point.model";
import { toYieldCurveLineResponse } from "../../common/mappers/yield-curve.mapper";

export function createGetYieldCurveHandler(
  panelPoints: Query<PanelPointsCriteria, PanelPointModel[]>,
  clock: Clock,
) {
  return {
    async handleAsync(country: string, signal?: AbortSignal): Promise<YieldCurveResponse> {
      const countryIso3 = createCountryIso3(country);
      const today = toPeriodDate(clock.now());

      const lines = await Promise.all(
        YIELD_LINES.map(async ({ name, daysAgo }) =>
          toYieldCurveLineResponse(
            name,
            await panelPoints.executeAsync(
              { codes: YIELD_CODES, asOf: daysBefore(today, daysAgo), countryIso3 },
              signal,
            ),
          ),
        ),
      );

      return { lines };
    },
  };
}
