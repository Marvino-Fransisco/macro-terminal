import type { FilingModel } from "./filing.model";

export type CompanyFilingsModel = {
  readonly cik: number;
  readonly name: string;
  readonly industry: string;
  readonly exchange: string;
  readonly fiscalYearEnd: string;
  readonly filings: readonly FilingModel[];
};
