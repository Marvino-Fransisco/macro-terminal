import type { StrengthFactorResponse } from "./strength-factor.response";

export type CurrencyResponse = {
  readonly iso3: string;
  readonly name: string;
  readonly currency: string | null;
  readonly isMajor: boolean;
  readonly peg: string | null;
  readonly score: number | null;
  readonly factors: readonly StrengthFactorResponse[];
};
