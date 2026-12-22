import type { CompanyFilingsModel } from "../../../../application/common/dtos/params/company-filings.model";
import type { SecSubmissionsResponse } from "../dtos/response/sec-submissions.response";

export function toCompanyFilingsModel(
  cik: number,
  { name, sicDescription, exchanges, fiscalYearEnd, filings }: SecSubmissionsResponse,
): CompanyFilingsModel {
  const { recent } = filings;

  return {
    cik,
    name,
    industry: sicDescription ?? "",
    exchange: exchanges?.find((exchange) => exchange) ?? "",
    fiscalYearEnd: fiscalYearEnd ?? "",
    filings: recent.form.map((form, index) => ({
      form,
      filedOn: recent.filingDate[index] ?? "",
      reportedOn: recent.reportDate[index] ?? "",
      accession: recent.accessionNumber[index] ?? "",
      folder: (recent.accessionNumber[index] ?? "").replaceAll("-", ""),
      document: recent.primaryDocument[index] ?? "",
      items: (recent.items[index] ?? "").split(",").filter((item) => item !== ""),
    })),
  };
}
