export type EarningsResponse = {
  readonly ticker: string;
  readonly name: string | null;
  readonly lastReported: string | null;
  readonly estimatedNext: string | null;
  readonly history: readonly string[];
};
