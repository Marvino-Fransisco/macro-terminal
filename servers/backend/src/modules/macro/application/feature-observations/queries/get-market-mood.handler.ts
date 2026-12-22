import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import { readGauge } from "../../../domain/feature-observations/value-objects/gauge";
import { sectorBreadth } from "../../../domain/feature-observations/value-objects/sector-study";
import { US_ISO3 } from "../../../domain/shared/constants/priorities";
import { daysBefore, toPeriodDate } from "../../../domain/shared/value-objects/period-date";
import { GAUGE_HISTORY_DAYS } from "../../common/constants/history-windows";
import { BREADTH_MONTHS, MARKET_MOOD } from "../../common/constants/market-mood";
import { MetricCode } from "../../common/constants/metric-codes";
import { SECTOR_CODES } from "../../common/constants/sectors";
import type { IndustryReturnsSource } from "../../common/contracts/outbound/industry-returns-source";
import type { MetricHistoriesCriteria } from "../../common/dtos/query/metric-histories.criteria";
import type { MarketMoodResponse } from "../../common/dtos/response/market-mood.response";
import type { LatestPointModel } from "../../common/dtos/result/latest-point.model";
import { toGaugeResponse, toHistories } from "../../common/mappers/gauge.mapper";

export function createGetMarketMoodHandler(
  metricHistories: Query<MetricHistoriesCriteria, LatestPointModel[]>,
  industryReturns: IndustryReturnsSource,
  clock: Clock,
) {
  return {
    async handleAsync(signal?: AbortSignal): Promise<MarketMoodResponse> {
      const today = toPeriodDate(clock.now());

      const [points, months] = await Promise.all([
        metricHistories.executeAsync(
          {
            countryIso3: US_ISO3,
            codes: [...MARKET_MOOD.parts.map(({ code }) => code), MetricCode.equityVolatility],
            from: daysBefore(today, GAUGE_HISTORY_DAYS),
          },
          signal,
        ),
        industryReturns.listMonthsAsync(signal).catch(() => []),
      ]);

      return {
        gauge: toGaugeResponse(readGauge(MARKET_MOOD, toHistories(points), today)),
        breadth: sectorBreadth(months, SECTOR_CODES, BREADTH_MONTHS),
      };
    },
  };
}
