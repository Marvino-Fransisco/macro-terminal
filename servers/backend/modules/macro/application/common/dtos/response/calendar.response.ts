import type { ReleaseEvent } from "../../../../domain/release-events/release-event.entity";
import type { AttributionResponse } from "./attribution.response";

export type CalendarResponse = {
  events: ReleaseEvent[];
  attributions: AttributionResponse[];
};
