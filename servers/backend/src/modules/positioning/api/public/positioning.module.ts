import type { createListPositionsHandler } from "../../application/common/queries/list-positions.handler";
import type { PositioningReports } from "./positioning-reports";

export function createPositioningModule(
  listPositions: ReturnType<typeof createListPositionsHandler>,
): PositioningReports {
  return { listPositionsAsync: (signal) => listPositions.handleAsync(signal) };
}
