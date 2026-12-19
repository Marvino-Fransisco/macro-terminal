import type { Tone } from "../enumerations/tone";

export type SignalBand = {
  readonly from: number | null;
  readonly label: string;
  readonly tone: Tone;
  readonly meaning: string;
};

export type Signal = {
  readonly code: string;
  readonly bandCode: string;
  readonly compareCode: string | null;
  readonly name: string;
  readonly formula: string;
  readonly bands: readonly SignalBand[];
};

export const currentBand = (bands: readonly SignalBand[], value: number): SignalBand | undefined =>
  bands.findLast((band) => band.from === null || value >= band.from);
