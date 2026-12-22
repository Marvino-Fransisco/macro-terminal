import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import { readRateMoves } from "../../../domain/feature-observations/value-objects/rate-moves";
import { US_ISO3 } from "../../../domain/shared/constants/priorities";
import { daysBefore, toPeriodDate } from "../../../domain/shared/value-objects/period-date";
import { FX_HISTORY_DAYS, FX_RATES } from "../../common/constants/fx-rates";
import type { MetricHistoriesCriteria } from "../../common/dtos/query/metric-histories.criteria";
import type { FxRateResponse } from "../../common/dtos/response/fx-rate.response";
import type { LatestPointModel } from "../../common/dtos/result/latest-point.model";
import { toHistories } from "../../common/mappers/gauge.mapper";

export function createGetFxRatesHandler(
  metricHistories: Query<MetricHistoriesCriteria, LatestPointModel[]>,
  clock: Clock,
) {
  return {
    async handleAsync(signal?: AbortSignal): Promise<FxRateResponse[]> {
      const histories = toHistories(
        await metricHistories.executeAsync(
          {
            countryIso3: US_ISO3,
            codes: FX_RATES.map(({ code }) => code),
            from: daysBefore(toPeriodDate(clock.now()), FX_HISTORY_DAYS),
          },
          signal,
        ),
      );

      return FX_RATES.map(({ code, name, decimals }) => {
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
