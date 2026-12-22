export type PriceResponse = {
  readonly ticker: string;
  readonly isAvailable: boolean;
  readonly day: string | null;
  readonly price: number | null;
  readonly changePercent: number | null;
  readonly shortAverage: number | null;
  readonly longAverage: number | null;
  readonly yearHigh: number | null;
  readonly yearLow: number | null;
  readonly belowHighPercent: number | null;
  readonly monthReturn: number | null;
  readonly quarterReturn: number | null;
  readonly yearReturn: number | null;
};
