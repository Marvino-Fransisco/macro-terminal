import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import type { SeriesCoverageCriteria } from "../../common/dtos/query/series-coverage.criteria";
import type { CoverageRowResponse } from "../../common/dtos/response/coverage-row.response";
import type { CoverageRowModel } from "../../common/dtos/result/coverage-row.model";
import { toCoverageRowResponse } from "../../common/mappers/country.mapper";

export function createGetCoverageHandler(
  seriesCoverage: Query<SeriesCoverageCriteria, CoverageRowModel[]>,
  clock: Clock,
) {
  return {
    async handleAsync(signal?: AbortSignal): Promise<CoverageRowResponse[]> {
      const rows = await seriesCoverage.executeAsync({ publicOnly: false }, signal);

      return rows.map((row) => toCoverageRowResponse(row, clock.now()));
    },
  };
}
