import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import {
  averageSize,
  dailyMoves,
  measureReaction,
} from "../../../domain/feature-observations/value-objects/release-reaction";
import { US_ISO3 } from "../../../domain/shared/constants/priorities";
import { toPeriodDate } from "../../../domain/shared/value-objects/period-date";
import { FIRST_DAY } from "../../common/constants/history-windows";
import { MetricCode } from "../../common/constants/metric-codes";
import {
  DATA_RELEASES,
  POLICY_MEETING,
  REACTION_CODES,
} from "../../common/constants/release-reactions";
import type { PolicyMeetingSource } from "../../common/contracts/outbound/policy-meeting-source";
import type { ReleaseHistorySource } from "../../common/contracts/outbound/release-history-source";
import type { MetricHistoriesCriteria } from "../../common/dtos/query/metric-histories.criteria";
import type { ReleaseReactionsResponse } from "../../common/dtos/response/release-reactions.response";
import type { LatestPointModel } from "../../common/dtos/result/latest-point.model";
import { toHistories } from "../../common/mappers/gauge.mapper";
import { toDataEvents, toMeetingEvents } from "../../common/mappers/release-reaction.mapper";

export function createGetReleaseReactionsHandler(
  metricHistories: Query<MetricHistoriesCriteria, LatestPointModel[]>,
  meetings: PolicyMeetingSource,
  releaseHistory: ReleaseHistorySource | undefined,
  clock: Clock,
) {
  return {
    async handleAsync(signal?: AbortSignal): Promise<ReleaseReactionsResponse> {
      const today = toPeriodDate(clock.now());

      const [points, meetingDates, releases] = await Promise.all([
        metricHistories.executeAsync(
          { countryIso3: US_ISO3, codes: REACTION_CODES, from: FIRST_DAY },
          signal,
        ),
        meetings.listMeetingsAsync(signal).catch(() => []),
        Promise.all(
          DATA_RELEASES.map(async (release) => {
            const [published, dates] = await Promise.all([
              releaseHistory
                ?.listFirstReleasesAsync(release.providerSeriesId, signal)
                .catch(() => []),
              releaseHistory?.listReleaseDatesAsync(release.releaseId, signal).catch(() => []),
            ]);

            return {
              ...release,
              published: published ?? [],
              dates: dates ?? [],
            };
          }),
        ),
      ]);

      const histories = toHistories(points);
      const moves = dailyMoves(histories.get(MetricCode.sp500Index) ?? []);

      const studies = [
        ...releases.map(({ code, name, measure, metricCode, published, dates }) => ({
          code,
          name,
          measure,
          dates,
          events: toDataEvents(published, metricCode, histories.get(metricCode) ?? []),
        })),
        {
          ...POLICY_MEETING,
          dates: meetingDates,
          events: toMeetingEvents(
            meetingDates,
            histories.get(MetricCode.policyRateTargetUpper) ?? [],
          ),
        },
      ];

      return {
        typicalSize: averageSize(moves),
        from: moves[0]?.periodDate ?? null,
        to: moves.at(-1)?.periodDate ?? null,
        releases: studies.map(({ code, name, measure, dates, events }) => ({
          code,
          name,
          measure,
          nextDate: dates.find((date) => date >= today) ?? null,
          reaction: measureReaction(moves, events) ?? null,
        })),
      };
    },
  };
}
