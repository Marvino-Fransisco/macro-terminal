import type { Tone } from "../enumerations/tone";

export type IndicatorNote = {
  readonly code: string;
  readonly upIs: Tone;
  readonly meaning: string;
};

export type IndicatorGroup = {
  readonly name: string;
  readonly indicators: readonly IndicatorNote[];
};
