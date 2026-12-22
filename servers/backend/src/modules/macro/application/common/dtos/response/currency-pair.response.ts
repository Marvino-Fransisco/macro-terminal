import type { PairVerdict } from "../../../../domain/countries/value-objects/pair-verdict";
import type { CurrencyResponse } from "./currency.response";
import type { PairRowResponse } from "./pair-row.response";

export type CurrencyPairResponse = {
  readonly base: CurrencyResponse;
  readonly quote: CurrencyResponse;
  readonly verdict: PairVerdict;
  readonly rateGap: number | null;
  readonly rows: readonly PairRowResponse[];
};
