export const CONDITION_STATES = ["met", "unmet", "judgement", "no-data"] as const;
export type ConditionState = (typeof CONDITION_STATES)[number];
