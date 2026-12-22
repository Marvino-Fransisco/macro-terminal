import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { readGauge } from "../../../domain/feature-observations/value-objects/gauge";
import { MacroError } from "../../../domain/shared/errors/macro.error";
import { US_ISO3 } from "../../../domain/shared/constants/priorities";
import { daysBefore, toPeriodDate } from "../../../domain/shared/value-objects/period-date";
import { GAUGE_HISTORY_DAYS } from "../../common/constants/history-windows";
import { MARKET_WEATHERS } from "../../common/constants/market-weathers";
import type { MetricHistoriesCriteria } from "../../common/dtos/query/metric-histories.criteria";
import type { GaugeResponse } from "../../common/dtos/response/gauge.response";
import type { LatestPointModel } from "../../common/dtos/result/latest-point.model";
import { toGaugeResponse, toHistories } from "../../common/mappers/gauge.mapper";

export function createGetMarketWeatherHandler(
  metricHistories: Query<MetricHistoriesCriteria, LatestPointModel[]>,
  clock: Clock,
) {
  return {
    async handleAsync(market: string, signal?: AbortSignal): Promise<GaugeResponse> {
      const gauge = MARKET_WEATHERS[market];

      if (!gauge) {
        throw new ErrorException(MacroError.marketNotFound).with({ market });
      }

      const today = toPeriodDate(clock.now());

      const codes = gauge.parts.flatMap(({ code, measure }) =>
        measure.kind === "gap" ? [code, measure.from] : [code],
      );

      const points = await metricHistories.executeAsync(
        {
          countryIso3: US_ISO3,
          codes: [...new Set(codes)],
          from: daysBefore(today, GAUGE_HISTORY_DAYS),
        },
        signal,
      );

      return toGaugeResponse(readGauge(gauge, toHistories(points), today));
    },
  };
}
