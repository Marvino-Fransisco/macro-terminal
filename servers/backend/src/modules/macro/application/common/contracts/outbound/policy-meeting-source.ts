import type { PeriodDate } from "../../../../domain/shared/value-objects/period-date";

export interface PolicyMeetingSource {
  listMeetingsAsync(signal?: AbortSignal): Promise<readonly PeriodDate[]>;
}
