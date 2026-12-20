export const TONES = ["good", "neutral", "bad"] as const;
export type Tone = (typeof TONES)[number];
