import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import type { PositioningReports } from "../api/public/positioning-reports";
import { createPositioningModule } from "../api/public/positioning.module";
import { createListPositionsHandler } from "../application/common/queries/list-positions.handler";
import { createCftcPositionReportSource } from "./cftc/v1/cftc-position-report-source";

export function composePositioningModule(baseUrl: string, clock: Clock): PositioningReports {
  return createPositioningModule(
    createListPositionsHandler(createCftcPositionReportSource(baseUrl, clock)),
  );
}
