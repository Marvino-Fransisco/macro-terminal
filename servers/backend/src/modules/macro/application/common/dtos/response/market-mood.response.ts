import type { SectorBreadth } from "../../../../domain/feature-observations/value-objects/sector-study";
import type { GaugeResponse } from "./gauge.response";

export type MarketMoodResponse = {
  readonly gauge: GaugeResponse;
  readonly breadth: SectorBreadth | null;
};
