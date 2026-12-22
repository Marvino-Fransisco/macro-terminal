import type { CompanyPeriod } from "../../../domain/shared/value-objects/company-period";
import type { PriceBar } from "../../../domain/shared/value-objects/price-bar";
import { hasSplitSince, summarizePrices } from "../../../domain/shared/value-objects/price-summary";
import { NO_VALUATION } from "../../../domain/shared/constants/valuation";
import { valueShares } from "../../../domain/shared/value-objects/share-valuation";
import type { PriceResponse } from "../dtos/response/price.response";
import type { ShareValuationResponse } from "../dtos/response/share-valuation.response";

export function toPriceResponse(
  ticker: string,
  bars: readonly PriceBar[] | undefined,
): PriceResponse {
  const summary = bars ? summarizePrices(bars) : null;

  return {
    ticker,
    isAvailable: summary !== null,
    day: summary?.day ?? null,
    price: summary?.price ?? null,
    changePercent: summary?.changePercent ?? null,
    shortAverage: summary?.shortAverage ?? null,
    longAverage: summary?.longAverage ?? null,
    yearHigh: summary?.yearHigh ?? null,
    yearLow: summary?.yearLow ?? null,
    belowHighPercent: summary?.belowHighPercent ?? null,
    monthReturn: summary?.monthReturn ?? null,
    quarterReturn: summary?.quarterReturn ?? null,
    yearReturn: summary?.yearReturn ?? null,
  };
}

export function toShareValuationResponse(
  bars: readonly PriceBar[] | undefined,
  year: CompanyPeriod | undefined,
): ShareValuationResponse {
  const price = bars?.at(-1)?.close;

  const isPriced =
    price !== undefined && year !== undefined && !hasSplitSince(bars ?? [], year.end);

  return {
    isPriced,
    yearEnd: year?.end ?? null,
    ...(isPriced ? valueShares(price, year) : NO_VALUATION),
  };
}
