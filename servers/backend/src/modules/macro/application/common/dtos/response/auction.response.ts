export type AuctionResponse = {
  readonly auctionDate: string;
  readonly issueDate: string;
  readonly kind: string;
  readonly term: string;
  readonly isReopening: boolean;
  readonly amount: number | null;
  readonly yield: number | null;
  readonly bidToCover: number | null;
  readonly usualBidToCover: number | null;
  readonly demand: string | null;
};
