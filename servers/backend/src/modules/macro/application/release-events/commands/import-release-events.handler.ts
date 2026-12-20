import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import type { UnitOfWork } from "@/shared-kernel/application/contracts/outbound/unit-of-work";
import { ProviderError } from "../../common/errors/provider.error";
import type { ReleaseEventRepository } from "../../../domain/release-events/release-event-repository";
import { createReleaseEvent } from "../../../domain/release-events/release-event.entity";
import type { SeriesRepository } from "../../../domain/series/series-repository";
import { acceleratePolling } from "../../../domain/services/accelerate-polling";
import { createProvider } from "../../../domain/shared/value-objects/provider";
import { createPeriodDate } from "../../../domain/shared/value-objects/period-date";
import { createPeriodRange } from "../../../domain/shared/value-objects/period-range";
import type { MacroDataProviderResolver } from "../../common/contracts/outbound/macro-data-provider-resolver";
import type { GetCalendarRequest } from "../../common/dtos/request/get-calendar.request";

export function createImportReleaseEventsHandler(
  releaseEvents: ReleaseEventRepository,
  series: SeriesRepository,
  unitOfWork: UnitOfWork,
  resolve: MacroDataProviderResolver,
  clock: Clock,
) {
  return {
    async handleAsync(
      provider: string,
      { from, to }: GetCalendarRequest,
      signal?: AbortSignal,
    ): Promise<number> {
      createPeriodRange(from, to);

      const name = createProvider(provider);
      const source = resolve(name);

      if (!source.fetchReleaseEventsAsync) {
        throw new ErrorException(ProviderError.releasesNotSupported).with({ provider });
      }

      const events = await source.fetchReleaseEventsAsync(from, to, signal);
      const now = clock.now();

      await unitOfWork.runAsync(async () => {
        const stored = await releaseEvents.getScheduledAsync(
          name,
          createPeriodDate(from),
          createPeriodDate(to),
          signal,
        );

        const known = new Set(stored.map((event) => `${event.releaseId}:${event.scheduledDate}`));

        const added = events
          .filter((event) => !known.has(`${event.releaseId}:${event.scheduledDate}`))
          .map((event) => createReleaseEvent(crypto.randomUUID(), event, now));

        if (added.length === 0) {
          return;
        }

        await releaseEvents.addAsync(added, signal);

        const affected = await series.getByReleasesAsync(
          name,
          [...new Set(added.map((event) => event.releaseId))],
          signal,
        );

        await series.saveAsync(acceleratePolling(added, affected, now), signal);
      }, signal);

      return events.length;
    },
  };
}
