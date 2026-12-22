import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { createTickers } from "../../../domain/shared/value-objects/ticker";
import { MAX_TICKERS } from "../constants/limits";
import type { CompanyDirectory } from "../contracts/outbound/company-directory";
import type { CompanyFilingSource } from "../contracts/outbound/company-filing-source";
import type { EarningsResponse } from "../dtos/response/earnings.response";
import { EquityError } from "../errors/equity.error";
import { toEarningsResponse } from "../mappers/company.mapper";

export function createListEarningsHandler(
  directory: CompanyDirectory,
  filingSource: CompanyFilingSource,
) {
  return {
    async handleAsync(symbols: string, signal?: AbortSignal): Promise<EarningsResponse[]> {
      const tickers = createTickers(symbols);

      if (tickers.length > MAX_TICKERS) {
        throw new ErrorException(EquityError.tooManyTickers);
      }

      return Promise.all(
        tickers.map(async (ticker) => {
          const cik = await directory.findCikAsync(ticker, signal);

          const company =
            cik === undefined
              ? undefined
              : await filingSource.getFilingsAsync(cik, signal).catch(() => undefined);

          return toEarningsResponse(ticker, company);
        }),
      );
    },
  };
}
