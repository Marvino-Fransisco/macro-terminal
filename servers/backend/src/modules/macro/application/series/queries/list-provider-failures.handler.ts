import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import type { ProviderFailureResponse } from "../../common/dtos/response/provider-failure.response";
import type { ProviderFailureModel } from "../../common/dtos/result/provider-failure.model";

export function createListProviderFailuresHandler(failures: Query<void, ProviderFailureModel[]>) {
  return {
    async handleAsync(signal?: AbortSignal): Promise<ProviderFailureResponse[]> {
      const rows = await failures.executeAsync(undefined, signal);

      return rows.map(({ provider, seriesId, consecutiveFailures }) => ({
        provider,
        seriesId,
        consecutiveFailures,
      }));
    },
  };
}
