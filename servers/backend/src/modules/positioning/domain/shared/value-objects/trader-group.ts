import { FULL_RANGE } from "../constants/position-index";

export type WeeklyPosition = {
  readonly date: string;
  readonly net: number;
};

export type TraderGroup = {
  readonly net: number;
  readonly change: number | null;
  readonly index: number | null;
};

export function summarizeGroup(weeks: readonly WeeklyPosition[]): TraderGroup | undefined {
  const sorted = [...weeks].sort((a, b) => b.date.localeCompare(a.date));
  const [latest, previous] = sorted;

  if (!latest) {
    return undefined;
  }

  const nets = sorted.map(({ net }) => net);
  const low = Math.min(...nets);
  const high = Math.max(...nets);

  return {
    net: latest.net,
    change: previous ? latest.net - previous.net : null,
    index: high === low ? null : Math.round((FULL_RANGE * (latest.net - low)) / (high - low)),
  };
}
