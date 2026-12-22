import { defineError } from "@/shared-kernel/domain/errors/error-definition";

export const TickerError = {
  invalid: defineError(
    "Validation",
    "Equity.Ticker.Invalid",
    "A ticker is made of letters, digits, dots or dashes, such as AAPL or BRK.B.",
  ),
};
