import type { PeriodDate } from "../shared/value-objects/period-date";
import type { Provider } from "../shared/enumerations/provider";
import type { ReleaseEvent } from "./release-event.entity";

export interface ReleaseEventRepository {
  getScheduledAsync(
    provider: Provider,
    from: PeriodDate,
    to: PeriodDate,
    signal?: AbortSignal,
  ): Promise<ReleaseEvent[]>;
  addAsync(events: readonly ReleaseEvent[], signal?: AbortSignal): Promise<void>;
}
