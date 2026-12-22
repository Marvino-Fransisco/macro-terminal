import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import { readGauge } from "../../../domain/feature-observations/value-objects/gauge";
import { US_ISO3 } from "../../../domain/shared/constants/priorities";
import { daysBefore, toPeriodDate } from "../../../domain/shared/value-objects/period-date";
import { GAUGE_HISTORY_DAYS } from "../../common/constants/history-windows";
import { MetricCode } from "../../common/constants/metric-codes";
import { VALUATION } from "../../common/constants/valuation";
import type { MetricHistoriesCriteria } from "../../common/dtos/query/metric-histories.criteria";
import type { GaugeResponse } from "../../common/dtos/response/gauge.response";
import type { LatestPointModel } from "../../common/dtos/result/latest-point.model";
import { toGaugeResponse, toHistories } from "../../common/mappers/gauge.mapper";

export function createGetValuationHandler(
  metricHistories: Query<MetricHistoriesCriteria, LatestPointModel[]>,
  clock: Clock,
) {
  return {
    async handleAsync(signal?: AbortSignal): Promise<GaugeResponse> {
      const today = toPeriodDate(clock.now());

      const points = await metricHistories.executeAsync(
        {
          countryIso3: US_ISO3,
          codes: [...VALUATION.parts.map(({ code }) => code), MetricCode.yield10y],
          from: daysBefore(today, GAUGE_HISTORY_DAYS),
        },
        signal,
      );

      return toGaugeResponse(readGauge(VALUATION, toHistories(points), today));
    },
  };
}
