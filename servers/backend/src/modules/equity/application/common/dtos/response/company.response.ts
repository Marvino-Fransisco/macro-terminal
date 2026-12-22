import type { CompanyPeriodResponse } from "./company-period.response";
import type { EarningsResponse } from "./earnings.response";
import type { FilingResponse } from "./filing.response";

export type CompanyResponse = {
  readonly ticker: string;
  readonly name: string;
  readonly industry: string;
  readonly exchange: string;
  readonly fiscalYearEnd: string;
  readonly years: readonly CompanyPeriodResponse[];
  readonly quarters: readonly CompanyPeriodResponse[];
  readonly earnings: EarningsResponse;
  readonly insiderReports: number;
  readonly filings: readonly FilingResponse[];
};
