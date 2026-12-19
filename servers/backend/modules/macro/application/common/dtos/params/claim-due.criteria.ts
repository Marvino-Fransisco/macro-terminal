export type ClaimDueCriteria = {
  readonly now: Date;
  readonly leaseUntil: Date;
  readonly limit: number;
};
