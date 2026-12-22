export type CloseTradeRequest = {
  readonly id: string;
  readonly ownerId: string;
  readonly exitPrice: number;
  readonly exitedOn: string;
};
