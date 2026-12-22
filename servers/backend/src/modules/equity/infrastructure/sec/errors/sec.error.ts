import { defineError } from "@/shared-kernel/domain/errors/error-definition";

export const SecError = {
  noHoldingsTable: defineError(
    "Unavailable",
    "Equity.Sec.NoHoldingsTable",
    "The fund report has no holdings table.",
  ),
};
