import type { Tone } from "../../../../domain/shared/enumerations/tone";
import type { Point } from "../../../../domain/shared/value-objects/point";
import type { ReadingResponse } from "./reading.response";

export type IndicatorReadingResponse = ReadingResponse & {
  readonly previous: Point | null;
  readonly yearAgo: Point | null;
  readonly upIs: Tone;
  readonly meaning: string;
  readonly trend: readonly Point[];
};
