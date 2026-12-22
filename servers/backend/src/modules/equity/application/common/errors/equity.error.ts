import { defineError } from "@/shared-kernel/domain/errors/error-definition";

export const EquityError = {
  companyNotFound: defineError(
    "NotFound",
    "Equity.Company.NotFound",
    "This ticker is not in the company list.",
  ),
  fundNotFound: defineError("NotFound", "Equity.Fund.NotFound", "This fund is not followed."),
  tooManyTickers: defineError(
    "Validation",
    "Equity.Earnings.TooManyTickers",
    "Too many tickers were asked for at once.",
  ),
};
