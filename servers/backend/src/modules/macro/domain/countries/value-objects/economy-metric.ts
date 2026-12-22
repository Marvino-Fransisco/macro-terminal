import type { Point } from "../../shared/value-objects/point";

export type ReadingKey =
  | "rate"
  | "earlierRate"
  | "inflation"
  | "growth"
  | "currentAccount"
  | "yield"
  | "unemployment"
  | "debt";

export type EconomyReadings = Readonly<Partial<Record<ReadingKey, Point>>>;

export type EconomyMetric = {
  readonly key: string;
  readonly name: string;
  readonly unit: string;
  readonly decimals: number;
  readonly weight: number;
  readonly reason: string;
  readonly inputs: readonly [ReadingKey, ...ReadingKey[]];
  readonly compute: (values: readonly number[]) => number;
  readonly merit: (value: number) => number;
};

export function measure(
  { inputs, compute }: EconomyMetric,
  readings: EconomyReadings,
): Point | undefined {
  const points = inputs.map((key) => readings[key]).filter((point) => point !== undefined);
  const [dated] = points;

  return dated && points.length === inputs.length
    ? { periodDate: dated.periodDate, value: compute(points.map(({ value }) => value)) }
    : undefined;
}
