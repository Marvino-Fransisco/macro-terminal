import type { PositionReportModel } from "../../dtos/params/position-report.model";

export interface PositionReportSource {
  listReportsAsync(signal?: AbortSignal): Promise<readonly PositionReportModel[]>;
}
