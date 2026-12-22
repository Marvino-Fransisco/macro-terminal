import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { createTickers } from "../../../domain/shared/value-objects/ticker";
import { MAX_TICKERS } from "../constants/limits";
import type { PriceSource } from "../contracts/outbound/price-source";
import type { PricesResponse } from "../dtos/response/prices.response";
import { EquityError } from "../errors/equity.error";
import { toPriceResponse } from "../mappers/price.mapper";

export function createListPricesHandler(priceSource: PriceSource | undefined) {
  return {
    async handleAsync(symbols: string, signal?: AbortSignal): Promise<PricesResponse> {
      const tickers = createTickers(symbols);

      if (tickers.length > MAX_TICKERS) {
        throw new ErrorException(EquityError.tooManyTickers);
      }

      const prices = await Promise.all(
        tickers.map(async (ticker) =>
          toPriceResponse(
            ticker,
            await priceSource?.listBarsAsync(ticker, signal).catch(() => undefined),
          ),
        ),
      );

      return { isConnected: priceSource !== undefined, prices };
    },
  };
}
