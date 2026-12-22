export type TradeConditionsRequest = {
  readonly policyLabel: string | null;
  readonly policyScore: number | null;
  readonly weatherLabel: string | null;
  readonly weatherScore: number | null;
  readonly regime: string | null;
};
