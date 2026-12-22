import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import { createCountryIso3 } from "@/shared-kernel/domain/value-objects/country-iso3";
import { daysBefore, toPeriodDate } from "../../../domain/shared/value-objects/period-date";
import { INDICATOR_HISTORY_DAYS } from "../../common/constants/history-windows";
import { INDICATOR_CODES, INDICATOR_GROUPS } from "../../common/constants/indicator-groups";
import type { MetricHistoriesCriteria } from "../../common/dtos/query/metric-histories.criteria";
import type { IndicatorGroupResponse } from "../../common/dtos/response/indicator-group.response";
import type { LatestPointModel } from "../../common/dtos/result/latest-point.model";
import { toHistories } from "../../common/mappers/gauge.mapper";
import { toIndicatorGroupResponse } from "../../common/mappers/indicator-group.mapper";

export function createGetIndicatorBoardHandler(
  metricHistories: Query<MetricHistoriesCriteria, LatestPointModel[]>,
  clock: Clock,
) {
  return {
    async handleAsync(country: string, signal?: AbortSignal): Promise<IndicatorGroupResponse[]> {
      const from = daysBefore(toPeriodDate(clock.now()), INDICATOR_HISTORY_DAYS);

      const histories = toHistories(
        await metricHistories.executeAsync(
          { countryIso3: createCountryIso3(country), codes: INDICATOR_CODES, from },
          signal,
        ),
      );

      return INDICATOR_GROUPS.map((group) => toIndicatorGroupResponse(group, histories));
    },
  };
}
