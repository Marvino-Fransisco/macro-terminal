export type FxRate = {
  code: string;
  name: string;
  decimals: number;
  periodDate: string | null;
  value: number | null;
  dayChange: number | null;
  monthChange: number | null;
  quarterChange: number | null;
  yearChange: number | null;
  againstAverage: number | null;
};
