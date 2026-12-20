import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import type { CoverageCriteria } from "../../common/dtos/query/coverage.criteria";
import type { CoverageRowResponse } from "../../common/dtos/response/coverage-row.response";
import type { CoverageRowModel } from "../../common/dtos/result/coverage-row.model";
import { toCoverageRowResponse } from "../../common/mappers/country.mapper";

export function createGetCoverageHandler(
  coverage: Query<CoverageCriteria, CoverageRowModel[]>,
  clock: Clock,
) {
  return {
    async handleAsync(signal?: AbortSignal): Promise<CoverageRowResponse[]> {
      const rows = await coverage.executeAsync({ publicOnly: false }, signal);

      return rows.map((row) => toCoverageRowResponse(row, clock.now()));
    },
  };
}
