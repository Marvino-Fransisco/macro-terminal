import { defineError } from "@/shared-kernel/domain/errors/error-definition";
import { MAX_SYMBOL_LENGTH } from "../constants/limits";

export const TickerSymbolError = {
  invalid: defineError(
    "Validation",
    "Workspace.TickerSymbol.Invalid",
    `A ticker is up to ${MAX_SYMBOL_LENGTH} letters, digits, dots or dashes, such as AAPL or BRK.B.`,
  ),
};
