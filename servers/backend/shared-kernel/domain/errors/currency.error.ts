import { defineError } from "./error-definition";
import { CURRENCY_LENGTH } from "../constants/currency";

export const CurrencyError = {
  unsupported: defineError("Validation", "Currency.Unsupported", "The currency is not supported."),
  invalidLength: defineError(
    "Validation",
    "Currency.InvalidLength",
    `Currency must be exactly ${CURRENCY_LENGTH} characters long.`,
  ),
};
