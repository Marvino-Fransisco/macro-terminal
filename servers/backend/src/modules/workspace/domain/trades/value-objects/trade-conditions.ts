import { MAX_LABEL_LENGTH } from "../constants/trade";

export type TradeConditions = {
  readonly policyLabel: string | null;
  readonly policyScore: number | null;
  readonly weatherLabel: string | null;
  readonly weatherScore: number | null;
  readonly regime: string | null;
};

const toLabel = (value: string | null) => value?.trim().slice(0, MAX_LABEL_LENGTH) || null;
const toScore = (value: number | null) => (value !== null && Number.isFinite(value) ? value : null);

export const createTradeConditions = (conditions: TradeConditions): TradeConditions => ({
  policyLabel: toLabel(conditions.policyLabel),
  policyScore: toScore(conditions.policyScore),
  weatherLabel: toLabel(conditions.weatherLabel),
  weatherScore: toScore(conditions.weatherScore),
  regime: toLabel(conditions.regime),
});
