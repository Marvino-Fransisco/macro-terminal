import type { PositionResponse } from "../../application/common/dtos/response/position.response";

export interface PositioningReports {
  listPositionsAsync(signal?: AbortSignal): Promise<PositionResponse[]>;
}
