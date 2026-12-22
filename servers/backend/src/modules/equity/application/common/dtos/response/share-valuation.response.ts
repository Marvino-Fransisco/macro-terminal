export type ShareValuationResponse = {
  readonly isPriced: boolean;
  readonly yearEnd: string | null;
  readonly marketValue: number | null;
  readonly priceToEarnings: number | null;
  readonly priceToSales: number | null;
  readonly cashFlowYield: number | null;
};
