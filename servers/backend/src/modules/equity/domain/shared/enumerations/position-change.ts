export const POSITION_CHANGES = ["new", "added", "trimmed", "unchanged"] as const;
export type PositionChange = (typeof POSITION_CHANGES)[number];
