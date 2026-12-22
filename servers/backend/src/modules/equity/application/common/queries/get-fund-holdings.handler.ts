import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { comparePortfolios } from "../../../domain/shared/value-objects/portfolio";
import { HOLDINGS_FORM } from "../../../domain/shared/constants/filing-forms";
import { FUNDS } from "../constants/funds";
import { EXITS_SHOWN, HOLDINGS_SHOWN } from "../constants/limits";
import type { CompanyFilingSource } from "../contracts/outbound/company-filing-source";
import type { FundHoldingSource } from "../contracts/outbound/fund-holding-source";
import type { FundHoldingsResponse } from "../dtos/response/fund-holdings.response";
import { EquityError } from "../errors/equity.error";

export function createGetFundHoldingsHandler(
  filingSource: CompanyFilingSource,
  holdingSource: FundHoldingSource | undefined,
) {
  return {
    async handleAsync(id: string, signal?: AbortSignal): Promise<FundHoldingsResponse> {
      const fund = FUNDS.find((item) => item.id === id);

      if (!fund) {
        throw new ErrorException(EquityError.fundNotFound).with({ id });
      }

      const cik = Number(fund.id);
      const { filings } = await filingSource.getFilingsAsync(cik, signal);
      const [latest, earlier] = filings.filter(({ form }) => form === HOLDINGS_FORM);

      const empty = {
        fund,
        isAvailable: false,
        reportedOn: latest?.reportedOn ?? null,
        filedOn: latest?.filedOn ?? null,
        comparedWith: null,
        total: 0,
        count: 0,
        positions: [],
        exits: [],
      };

      if (!holdingSource || !latest) {
        return empty;
      }

      const [current, previous] = await Promise.all([
        holdingSource.listHoldingsAsync(cik, latest, signal),
        earlier
          ? holdingSource.listHoldingsAsync(cik, earlier, signal).catch(() => undefined)
          : undefined,
      ]);

      const { total, positions, exits } = comparePortfolios(current, previous);

      return {
        ...empty,
        isAvailable: true,
        comparedWith: previous && earlier ? earlier.reportedOn : null,
        total,
        count: positions.length,
        positions: positions.slice(0, HOLDINGS_SHOWN),
        exits: exits.slice(0, EXITS_SHOWN),
      };
    },
  };
}
