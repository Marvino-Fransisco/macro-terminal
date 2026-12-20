import { NEUTRAL_TILT, STRONG_TILT, TILT } from "../constants/tilt-levels";
import { evaluateConditions, type Condition, type LatestPoints } from "./condition";

export type TiltEffect = {
  readonly market: string;
  readonly weight: number;
  readonly reason: string;
};
export type TiltRule = {
  readonly conditions: readonly Condition[];
  readonly effects: readonly TiltEffect[];
};
export type MarketTilt = {
  readonly score: number;
  readonly label: string;
  readonly effects: readonly TiltEffect[];
};

function tiltLabel(score: number): string {
  if (score >= STRONG_TILT) {
    return "Strong tailwind";
  }

  if (score >= TILT) {
    return "Tailwind";
  }

  if (score > NEUTRAL_TILT) {
    return "Neutral";
  }

  return score > -STRONG_TILT ? "Headwind" : "Strong headwind";
}

export function marketTilt(
  market: string,
  rules: readonly TiltRule[],
  latest: LatestPoints,
): MarketTilt {
  const effects = rules
    .filter((rule) => evaluateConditions(rule.conditions, latest) === "met")
    .flatMap((rule) => rule.effects.filter((effect) => effect.market === market));

  const score = effects.reduce((sum, effect) => sum + effect.weight, 0);

  return { score, label: tiltLabel(score), effects };
}
