export type ProviderFailureResponse = {
  readonly provider: string;
  readonly seriesId: string;
  readonly consecutiveFailures: number;
};
