export type PriceMoveResponse = {
  readonly code: string;
  readonly name: string;
  readonly decimals: number;
  readonly periodDate: string | null;
  readonly value: number | null;
  readonly dayChange: number | null;
  readonly monthChange: number | null;
  readonly quarterChange: number | null;
  readonly yearChange: number | null;
  readonly againstAverage: number | null;
};
