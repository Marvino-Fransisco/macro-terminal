import type { MarketTilt } from "../../../../domain/shared/value-objects/tilt";
import type { ReadingResponse } from "./reading.response";
import type { ThesisResponse } from "./thesis.response";

export type MarketResponse = {
  code: string;
  name: string;
  tilt: MarketTilt;
  prices: ReadingResponse[];
  theses: ThesisResponse[];
};
