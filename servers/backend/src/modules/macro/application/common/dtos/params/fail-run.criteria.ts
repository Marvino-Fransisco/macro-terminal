export type FailRunCriteria = {
  readonly runId: string;
  readonly seriesId: string;
  readonly error: string;
  readonly now: Date;
  readonly nextPollAt: Date;
};
