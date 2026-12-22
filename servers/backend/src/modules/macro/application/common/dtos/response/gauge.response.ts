import type { SignalBand } from "../../../../domain/shared/value-objects/signal";
import type { GaugePartResponse } from "./gauge-part.response";

export type GaugeResponse = {
  readonly score: number | null;
  readonly band: SignalBand | null;
  readonly parts: readonly GaugePartResponse[];
};
