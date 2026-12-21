import type { LineChartBand } from "bokman-ui/line-chart";
import type { Outlook, Signal } from "../api/types";

const REGIME_OFFSET = 0.5;

export function signalBands({ reading, bands, bandsApplyToValue }: Signal): LineChartBand[] {
  if (!bandsApplyToValue) {
    return [];
  }

  const offset = reading.unit === "regime" ? REGIME_OFFSET : 0;

  return bands.map((band, index) => {
    const next = bands[index + 1]?.from ?? null;

    return {
      label: band.label,
      from: band.from === null ? null : band.from - offset,
      to: next === null ? null : next - offset,
    };
  });
}

export const outlookBands = ({ branches }: Outlook): LineChartBand[] =>
  branches.map((branch) => ({
    label: branch.kind === "base" ? "Base case" : `${branch.kind === "up" ? "Up" : "Down"} case`,
    from: branch.atLeast ?? null,
    to: branch.below ?? null,
  }));
