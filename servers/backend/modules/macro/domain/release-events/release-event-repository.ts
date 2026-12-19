import type { ReleaseEventInput } from "./release-event.entity";

export interface ReleaseEventRepository {
  addAsync(events: readonly ReleaseEventInput[], now: Date, signal?: AbortSignal): Promise<void>;
}
