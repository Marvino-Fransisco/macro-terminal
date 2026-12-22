import type { IndicatorReadingResponse } from "./indicator-reading.response";

export type IndicatorGroupResponse = {
  readonly name: string;
  readonly indicators: readonly IndicatorReadingResponse[];
};
