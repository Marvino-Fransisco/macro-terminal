import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { readRateMoves } from "../../../domain/feature-observations/value-objects/rate-moves";
import { US_ISO3 } from "../../../domain/shared/constants/priorities";
import { MacroError } from "../../../domain/shared/errors/macro.error";
import { daysBefore, toPeriodDate } from "../../../domain/shared/value-objects/period-date";
import { PRICE_GROUPS, PRICE_HISTORY_DAYS } from "../../common/constants/price-groups";
import type { MetricHistoriesCriteria } from "../../common/dtos/query/metric-histories.criteria";
import type { PriceMoveResponse } from "../../common/dtos/response/price-move.response";
import type { LatestPointModel } from "../../common/dtos/result/latest-point.model";
import { toHistories } from "../../common/mappers/gauge.mapper";

export function createGetPriceMovesHandler(
  metricHistories: Query<MetricHistoriesCriteria, LatestPointModel[]>,
  clock: Clock,
) {
  return {
    async handleAsync(group: string, signal?: AbortSignal): Promise<PriceMoveResponse[]> {
      const items = PRICE_GROUPS[group];

      if (!items) {
        throw new ErrorException(MacroError.marketNotFound).with({ group });
      }

      const histories = toHistories(
        await metricHistories.executeAsync(
          {
            countryIso3: US_ISO3,
            codes: items.map(({ code }) => code),
            from: daysBefore(toPeriodDate(clock.now()), PRICE_HISTORY_DAYS),
          },
          signal,
        ),
      );

      return items.map(({ code, name, decimals }) => {
        const moves = readRateMoves(histories.get(code) ?? []);

        return {
          code,
          name,
          decimals,
          periodDate: moves?.latest.periodDate ?? null,
          value: moves?.latest.value ?? null,
          dayChange: moves?.dayChange ?? null,
          monthChange: moves?.monthChange ?? null,
          quarterChange: moves?.quarterChange ?? null,
          yearChange: moves?.yearChange ?? null,
          againstAverage: moves?.againstAverage ?? null,
        };
      });
    },
  };
}
