import type { YieldCurveLine } from "../api/types";

const FLAT_LIMIT = 0.25;

export function yieldSpread({ points }: YieldCurveLine, long: string, short: string): number | null {
  const valueOf = (maturity: string) => points.find((point) => point.maturity === maturity)?.value;
  const [longValue, shortValue] = [valueOf(long), valueOf(short)];

  return longValue === undefined || shortValue === undefined ? null : longValue - shortValue;
}

export function describeCurve(spread: number | null): { title: string; meaning: string } {
  if (spread === null) {
    return { title: "No reading", meaning: "One of the two yields is missing." };
  }

  if (spread < 0) {
    return {
      title: "Inverted",
      meaning: "Short yields are above long ones. Investors expect rate cuts, which has often come before a recession.",
    };
  }

  return spread < FLAT_LIMIT
    ? { title: "Flat", meaning: "Short and long yields are close. Investors see little growth or rate change ahead." }
    : {
        title: "Normal",
        meaning: "Long yields are above short ones, as usual when investors expect growth and inflation to hold up.",
      };
}
