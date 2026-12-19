import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { ProviderError } from "../../common/errors/provider.error";
import type { ReleaseEventRepository } from "../../../domain/release-events/release-event-repository";
import { createProvider } from "../../../domain/shared/value-objects/provider";
import { createPeriodRange } from "../../../domain/shared/value-objects/period-range";
import type { MacroDataProviderResolver } from "../../common/contracts/outbound/macro-data-provider-resolver";
import type { GetCalendarRequest } from "../../common/dtos/request/get-calendar.request";

export function createImportReleaseEventsHandler(repository: ReleaseEventRepository, resolve: MacroDataProviderResolver, clock: Clock) {
  return {
    async handleAsync(provider: string, { from, to }: GetCalendarRequest, signal?: AbortSignal): Promise<number> {
      createPeriodRange(from, to);
      const source = resolve(createProvider(provider));
      if (!source.fetchReleaseEventsAsync) {
        throw new ErrorException(ProviderError.releasesNotSupported).with({ provider });
      }
      const events = await source.fetchReleaseEventsAsync(from, to, signal);
      await repository.addAsync(events, clock.now(), signal);
      return events.length;
    },
  };
}
