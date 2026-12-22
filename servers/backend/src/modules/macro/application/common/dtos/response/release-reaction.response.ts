import type { Reaction } from "../../../../domain/feature-observations/value-objects/release-reaction";
import type { PeriodDate } from "../../../../domain/shared/value-objects/period-date";

export type ReleaseReactionResponse = {
  readonly code: string;
  readonly name: string;
  readonly measure: string;
  readonly nextDate: PeriodDate | null;
  readonly reaction: Reaction | null;
};
