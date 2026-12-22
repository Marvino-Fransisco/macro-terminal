import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import { sourceIndicators } from "../../../domain/feature-observations/value-objects/country-features";
import { US_ISO3 } from "../../../domain/shared/constants/priorities";
import { daysBefore, toPeriodDate } from "../../../domain/shared/value-objects/period-date";
import {
  INDICATOR_HISTORY_DAYS,
  MAX_RECENT_CHANGE_DAYS,
  RECENT_CHANGE_DAYS,
} from "../../common/constants/history-windows";
import { INDICATOR_CODES, INDICATOR_GROUPS } from "../../common/constants/indicator-groups";
import type { MetricHistoriesCriteria } from "../../common/dtos/query/metric-histories.criteria";
import type { RecentUpdatesCriteria } from "../../common/dtos/query/recent-updates.criteria";
import type { RecentChangeResponse } from "../../common/dtos/response/recent-change.response";
import type { LatestPointModel } from "../../common/dtos/result/latest-point.model";
import type { RecentUpdateModel } from "../../common/dtos/result/recent-update.model";
import { toHistories } from "../../common/mappers/gauge.mapper";
import { toIndicatorGroupResponse } from "../../common/mappers/indicator-group.mapper";

export function createGetRecentChangesHandler(
  metricHistories: Query<MetricHistoriesCriteria, LatestPointModel[]>,
  recentUpdates: Query<RecentUpdatesCriteria, RecentUpdateModel[]>,
  clock: Clock,
) {
  return {
    async handleAsync(
      window: number | undefined,
      signal?: AbortSignal,
    ): Promise<RecentChangeResponse[]> {
      const countryIso3 = US_ISO3;
      const today = toPeriodDate(clock.now());
      const days = Math.min(Math.max(window ?? RECENT_CHANGE_DAYS, 1), MAX_RECENT_CHANGE_DAYS);

      const [points, updates] = await Promise.all([
        metricHistories.executeAsync(
          { countryIso3, codes: INDICATOR_CODES, from: daysBefore(today, INDICATOR_HISTORY_DAYS) },
          signal,
        ),
        recentUpdates.executeAsync({ countryIso3, since: daysBefore(today, days) }, signal),
      ]);

      const histories = toHistories(points);
      const updated = new Map(updates.map(({ code, updatedOn }) => [code, updatedOn]));

      return INDICATOR_GROUPS.flatMap((group) =>
        toIndicatorGroupResponse(group, histories).indicators.flatMap((indicator) => {
          const [updatedOn] = sourceIndicators(indicator.code)
            .flatMap((code) => updated.get(code) ?? [])
            .sort((a, b) => b.localeCompare(a));

          return updatedOn && indicator.latest ? [{ updatedOn, group: group.name, indicator }] : [];
        }),
      ).sort((a, b) => b.updatedOn.localeCompare(a.updatedOn));
    },
  };
}
