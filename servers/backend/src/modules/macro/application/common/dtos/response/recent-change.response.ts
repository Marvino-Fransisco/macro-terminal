import type { IndicatorReadingResponse } from "./indicator-reading.response";

export type RecentChangeResponse = {
  readonly updatedOn: string;
  readonly group: string;
  readonly indicator: IndicatorReadingResponse;
};
