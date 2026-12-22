import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import { readGauge } from "../../../domain/feature-observations/value-objects/gauge";
import { US_ISO3 } from "../../../domain/shared/constants/priorities";
import { findMetric } from "../../../domain/shared/value-objects/metric";
import { daysBefore, toPeriodDate } from "../../../domain/shared/value-objects/period-date";
import { GAUGE_HISTORY_DAYS } from "../constants/history-windows";
import { MetricCode } from "../constants/metric-codes";
import { METRICS } from "../constants/metrics";
import { POLICY_STANCE } from "../constants/policy-stance";
import type { PolicyMeetingSource } from "../contracts/outbound/policy-meeting-source";
import type { MetricHistoriesCriteria } from "../dtos/query/metric-histories.criteria";
import type { PolicyStanceResponse } from "../dtos/response/policy-stance.response";
import type { LatestPointModel } from "../dtos/result/latest-point.model";
import { toGaugeResponse, toHistories } from "../mappers/gauge.mapper";

export function createGetPolicyStanceHandler(
  metricHistories: Query<MetricHistoriesCriteria, LatestPointModel[]>,
  meetings: PolicyMeetingSource,
  clock: Clock,
) {
  return {
    async handleAsync(signal?: AbortSignal): Promise<PolicyStanceResponse> {
      const today = toPeriodDate(clock.now());

      const codes = [
        ...POLICY_STANCE.parts.map(({ code }) => code),
        MetricCode.cpiCoreYoy,
        MetricCode.fedRateProjection,
      ];

      const [points, dates] = await Promise.all([
        metricHistories.executeAsync(
          { countryIso3: US_ISO3, codes, from: daysBefore(today, GAUGE_HISTORY_DAYS) },
          signal,
        ),
        meetings.listMeetingsAsync(signal).catch(() => []),
      ]);

      const histories = toHistories(points);

      return {
        gauge: toGaugeResponse(readGauge(POLICY_STANCE, histories, today)),
        rate: {
          ...findMetric(METRICS, MetricCode.centralBankRate),
          latest: histories.get(MetricCode.centralBankRate)?.at(-1) ?? null,
        },
        nextMeeting: dates.find((date) => date >= today) ?? null,
        projections: histories.get(MetricCode.fedRateProjection) ?? [],
      };
    },
  };
}
