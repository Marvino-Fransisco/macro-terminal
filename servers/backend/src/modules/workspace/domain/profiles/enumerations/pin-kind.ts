export const PIN_KINDS = ["indicator", "gauge", "chart"] as const;
export type PinKind = (typeof PIN_KINDS)[number];
