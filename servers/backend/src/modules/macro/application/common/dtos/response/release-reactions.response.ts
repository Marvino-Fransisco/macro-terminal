import type { PeriodDate } from "../../../../domain/shared/value-objects/period-date";
import type { ReleaseReactionResponse } from "./release-reaction.response";

export type ReleaseReactionsResponse = {
  readonly typicalSize: number | null;
  readonly from: PeriodDate | null;
  readonly to: PeriodDate | null;
  readonly releases: readonly ReleaseReactionResponse[];
};
