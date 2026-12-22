import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import { readGauge } from "../../../domain/feature-observations/value-objects/gauge";
import { US_ISO3 } from "../../../domain/shared/constants/priorities";
import { daysBefore, toPeriodDate } from "../../../domain/shared/value-objects/period-date";
import { GAUGE_HISTORY_DAYS } from "../../common/constants/history-windows";
import { STOCK_WEATHER } from "../../common/constants/stock-weather";
import type { MetricHistoriesCriteria } from "../../common/dtos/query/metric-histories.criteria";
import type { GaugeResponse } from "../../common/dtos/response/gauge.response";
import type { LatestPointModel } from "../../common/dtos/result/latest-point.model";
import { toGaugeResponse, toHistories } from "../../common/mappers/gauge.mapper";

export function createGetStockWeatherHandler(
  metricHistories: Query<MetricHistoriesCriteria, LatestPointModel[]>,
  clock: Clock,
) {
  return {
    async handleAsync(signal?: AbortSignal): Promise<GaugeResponse> {
      const today = toPeriodDate(clock.now());

      const points = await metricHistories.executeAsync(
        {
          countryIso3: US_ISO3,
          codes: STOCK_WEATHER.parts.map(({ code }) => code),
          from: daysBefore(today, GAUGE_HISTORY_DAYS),
        },
        signal,
      );

      return toGaugeResponse(readGauge(STOCK_WEATHER, toHistories(points), today));
    },
  };
}
