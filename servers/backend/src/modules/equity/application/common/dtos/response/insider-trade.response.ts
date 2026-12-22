export type InsiderTradeResponse = {
  readonly filedOn: string;
  readonly tradedOn: string;
  readonly insider: string;
  readonly role: string;
  readonly kind: string;
  readonly isBuy: boolean;
  readonly isSell: boolean;
  readonly shares: number;
  readonly price: number | null;
  readonly value: number | null;
  readonly sharesAfter: number | null;
};
