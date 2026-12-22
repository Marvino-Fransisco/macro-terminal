import type { GetCurrencyPairRequest } from "../../application/common/dtos/request/get-currency-pair.request";
import type { CurrencyBoardResponse } from "../../application/common/dtos/response/currency-board.response";
import type { CurrencyPairResponse } from "../../application/common/dtos/response/currency-pair.response";

export interface MacroCurrencies {
  getCurrencyBoardAsync(signal?: AbortSignal): Promise<CurrencyBoardResponse>;
  getCurrencyPairAsync(
    request: GetCurrencyPairRequest,
    signal?: AbortSignal,
  ): Promise<CurrencyPairResponse>;
}
