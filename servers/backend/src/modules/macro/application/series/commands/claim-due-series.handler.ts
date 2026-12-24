import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import type { SeriesRepository } from "../../../domain/series/series-repository";
import { leaseUntil } from "../../../domain/series/value-objects/polling";
import type { DueSeriesResponse } from "../../common/dtos/response/due-series.response";

export function createClaimDueSeriesHandler(repository: SeriesRepository, clock: Clock) {
  return {
    async handleAsync(
      limit: number,
      provider: DueSeriesResponse["provider"],
      signal?: AbortSignal,
    ): Promise<DueSeriesResponse[]> {
      const now = clock.now();
      const due = await repository.getDueAsync(now, leaseUntil(now), limit, provider, signal);

      return due.map(({ id, provider }) => ({ seriesId: id, provider }));
    },
  };
}
