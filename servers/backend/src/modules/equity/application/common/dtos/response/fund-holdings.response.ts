import type { Holding, Position } from "../../../../domain/shared/value-objects/portfolio";
import type { FundResponse } from "./fund.response";

export type FundHoldingsResponse = {
  readonly fund: FundResponse;
  readonly isAvailable: boolean;
  readonly reportedOn: string | null;
  readonly filedOn: string | null;
  readonly comparedWith: string | null;
  readonly total: number;
  readonly count: number;
  readonly positions: readonly Position[];
  readonly exits: readonly Holding[];
};
