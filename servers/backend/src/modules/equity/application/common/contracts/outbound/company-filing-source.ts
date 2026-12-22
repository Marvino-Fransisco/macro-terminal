import type { CompanyFilingsModel } from "../../dtos/params/company-filings.model";

export interface CompanyFilingSource {
  getFilingsAsync(cik: number, signal?: AbortSignal): Promise<CompanyFilingsModel>;
}
