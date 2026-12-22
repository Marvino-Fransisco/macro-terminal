import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { DAY_LENGTH, QUARTERS_PER_YEAR } from "../../../domain/shared/constants/periods";
import { STATEMENT_LINES } from "../constants/statement-lines";
import { buildPeriods } from "../../../domain/shared/value-objects/company-period";
import { addDays } from "../../../domain/shared/value-objects/day";
import { createTicker } from "../../../domain/shared/value-objects/ticker";
import { INSIDER_FORM, NOTABLE_FORMS } from "../../../domain/shared/constants/filing-forms";
import {
  FILINGS_SHOWN,
  INSIDER_WINDOW_DAYS,
  QUARTERS_SHOWN,
  YEARS_SHOWN,
} from "../constants/limits";
import type { CompanyDirectory } from "../contracts/outbound/company-directory";
import type { CompanyFactSource } from "../contracts/outbound/company-fact-source";
import type { CompanyFilingSource } from "../contracts/outbound/company-filing-source";
import type { PriceSource } from "../contracts/outbound/price-source";
import type { CompanyResponse } from "../dtos/response/company.response";
import { EquityError } from "../errors/equity.error";
import { toEarningsResponse, toFilingResponse, toPeriodResponses } from "../mappers/company.mapper";
import { toPriceResponse, toShareValuationResponse } from "../mappers/price.mapper";

export function createGetCompanyHandler(
  directory: CompanyDirectory,
  filingSource: CompanyFilingSource,
  factSource: CompanyFactSource,
  priceSource: PriceSource | undefined,
  clock: Clock,
) {
  return {
    async handleAsync(symbol: string, signal?: AbortSignal): Promise<CompanyResponse> {
      const ticker = createTicker(symbol);
      const cik = await directory.findCikAsync(ticker, signal);

      if (cik === undefined) {
        throw new ErrorException(EquityError.companyNotFound).with({ ticker });
      }

      const [company, facts, bars] = await Promise.all([
        filingSource.getFilingsAsync(cik, signal),
        factSource.listFactsAsync(cik, signal),
        priceSource?.listBarsAsync(ticker, signal).catch(() => undefined),
      ]);

      const years = buildPeriods(facts, STATEMENT_LINES, true);

      const since = addDays(clock.now().toISOString().slice(0, DAY_LENGTH), -INSIDER_WINDOW_DAYS);

      return {
        ticker,
        name: company.name,
        industry: company.industry,
        exchange: company.exchange,
        fiscalYearEnd: company.fiscalYearEnd,
        years: toPeriodResponses(years, 1, YEARS_SHOWN),
        quarters: toPeriodResponses(
          buildPeriods(facts, STATEMENT_LINES, false),
          QUARTERS_PER_YEAR,
          QUARTERS_SHOWN,
        ),
        earnings: toEarningsResponse(ticker, company),
        insiderReports: company.filings.filter(
          ({ form, filedOn }) => form === INSIDER_FORM && filedOn >= since,
        ).length,
        filings: company.filings
          .filter(({ form }) => NOTABLE_FORMS.has(form))
          .slice(0, FILINGS_SHOWN)
          .map((filing) => toFilingResponse(cik, filing)),
        price: toPriceResponse(ticker, bars),
        valuation: toShareValuationResponse(bars, years.at(-1)),
      };
    },
  };
}
