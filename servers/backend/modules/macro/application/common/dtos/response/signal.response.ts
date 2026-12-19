import type { SignalBand } from "../../../../domain/shared/value-objects/signal";
import type { ReadingResponse } from "./reading.response";

export type SignalResponse = {
  reading: ReadingResponse;
  compare: ReadingResponse | null;
  formula: string;
  bands: readonly SignalBand[];
  bandsApplyToValue: boolean;
  current: SignalBand | null;
};
