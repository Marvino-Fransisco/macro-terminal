import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import { studySectors } from "../../../domain/feature-observations/value-objects/sector-study";
import { US_ISO3 } from "../../../domain/shared/constants/priorities";
import { toPoint } from "../../../domain/shared/value-objects/point";
import { FIRST_DAY } from "../../common/constants/history-windows";
import { MetricCode } from "../../common/constants/metric-codes";
import { SECTOR_CODES } from "../../common/constants/sectors";
import type { IndustryReturnsSource } from "../../common/contracts/outbound/industry-returns-source";
import type { MetricHistoriesCriteria } from "../../common/dtos/query/metric-histories.criteria";
import type { SectorPlaybookResponse } from "../../common/dtos/response/sector-playbook.response";
import type { LatestPointModel } from "../../common/dtos/result/latest-point.model";
import { toRegimePlaybookResponse } from "../../common/mappers/sector-playbook.mapper";

export function createGetSectorPlaybookHandler(
  metricHistories: Query<MetricHistoriesCriteria, LatestPointModel[]>,
  industries: IndustryReturnsSource,
) {
  return {
    async handleAsync(signal?: AbortSignal): Promise<SectorPlaybookResponse> {
      const [points, months] = await Promise.all([
        metricHistories.executeAsync(
          { countryIso3: US_ISO3, codes: [MetricCode.growthInflationRegime], from: FIRST_DAY },
          signal,
        ),
        industries.listMonthsAsync(signal),
      ]);

      const regimes = points.map(toPoint);
      const first = regimes[0]?.periodDate;
      const covered = months.filter(({ month }) => first !== undefined && `${month}-01` >= first);

      return {
        current: regimes.at(-1) ?? null,
        from: covered[0]?.month ?? null,
        to: covered.at(-1)?.month ?? null,
        regimes: studySectors(covered, regimes, SECTOR_CODES).map(toRegimePlaybookResponse),
      };
    },
  };
}
