import type { InsiderTrade } from "../../../../domain/shared/value-objects/insider-trade";
import type { FilingModel } from "../../dtos/params/filing.model";

export interface InsiderReportSource {
  listTradesAsync(
    cik: number,
    report: FilingModel,
    signal?: AbortSignal,
  ): Promise<readonly InsiderTrade[]>;
}
