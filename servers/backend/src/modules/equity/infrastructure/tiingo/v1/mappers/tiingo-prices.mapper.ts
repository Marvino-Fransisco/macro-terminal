import { DAY_LENGTH } from "../../../../domain/shared/constants/periods";
import type { PriceBar } from "../../../../domain/shared/value-objects/price-bar";
import type { TiingoPricesResponse } from "../dtos/response/tiingo-prices.response";

export const toPriceBars = (rows: TiingoPricesResponse): PriceBar[] =>
  rows
    .map(({ date, close, adjClose, splitFactor }) => ({
      day: date.slice(0, DAY_LENGTH),
      close,
      adjustedClose: adjClose,
      splitFactor,
    }))
    .sort((a, b) => a.day.localeCompare(b.day));
