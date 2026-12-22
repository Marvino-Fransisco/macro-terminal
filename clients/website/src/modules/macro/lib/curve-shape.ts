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

const STEADY_LIMIT = 0.1;

export type CurveMove = { title: string; meaning: string; short: number; long: number };

export function describeMove(latest: YieldCurveLine, earlier: YieldCurveLine | undefined): CurveMove | null {
  const changeOf = (maturity: string) => {
    const [now, before] = [latest, earlier].map(
      (line) => line?.points.find((point) => point.maturity === maturity)?.value,
    );

    return now === undefined || before === undefined ? null : now - before;
  };

  const [short, long] = [changeOf("2Y"), changeOf("10Y")];

  if (short === null || long === null) {
    return null;
  }

  const steepening = long - short;
  const isFalling = short + long < 0;

  if (Math.abs(steepening) < STEADY_LIMIT) {
    return {
      short,
      long,
      title: isFalling ? "Yields fell together" : "Yields rose together",
      meaning: isFalling
        ? "Short and long yields fell by about the same. The whole market expects lower rates."
        : "Short and long yields rose by about the same. The whole market expects higher rates.",
    };
  }

  if (steepening > 0) {
    return isFalling
      ? {
          short,
          long,
          title: "Bull steepening",
          meaning: "Short yields fell more than long ones. Traders expect rate cuts, often as growth slows.",
        }
      : {
          short,
          long,
          title: "Bear steepening",
          meaning: "Long yields rose more than short ones. Buyers want more pay for inflation or heavy borrowing.",
        };
  }

  return isFalling
    ? {
        short,
        long,
        title: "Bull flattening",
        meaning: "Long yields fell more than short ones. Investors expect weaker growth and lower inflation later.",
      }
    : {
        short,
        long,
        title: "Bear flattening",
        meaning: "Short yields rose more than long ones. Traders expect the Fed to raise rates or hold them longer.",
      };
}
