export type Price = {
  ticker: string;
  isAvailable: boolean;
  day: string | null;
  price: number | null;
  changePercent: number | null;
  shortAverage: number | null;
  longAverage: number | null;
  yearHigh: number | null;
  yearLow: number | null;
  belowHighPercent: number | null;
  monthReturn: number | null;
  quarterReturn: number | null;
  yearReturn: number | null;
};
export type Prices = { isConnected: boolean; prices: Price[] };
