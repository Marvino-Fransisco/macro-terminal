import type { CompleteRunCriteria } from "../../dtos/params/complete-run.criteria";
import type { FailRunCriteria } from "../../dtos/params/fail-run.criteria";

export interface IngestionLog {
  startAsync(seriesId: string, signal?: AbortSignal): Promise<string>;
  completeAsync(criteria: CompleteRunCriteria, signal?: AbortSignal): Promise<number>;
  failAsync(criteria: FailRunCriteria, signal?: AbortSignal): Promise<void>;
}
