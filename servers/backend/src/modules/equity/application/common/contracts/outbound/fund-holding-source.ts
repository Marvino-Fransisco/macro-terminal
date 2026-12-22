import type { Holding } from "../../../../domain/shared/value-objects/portfolio";
import type { FilingModel } from "../../dtos/params/filing.model";

export interface FundHoldingSource {
  listHoldingsAsync(
    cik: number,
    report: FilingModel,
    signal?: AbortSignal,
  ): Promise<readonly Holding[]>;
}
