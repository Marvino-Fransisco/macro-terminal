const STROKES = ["stroke-info", "stroke-warning [stroke-dasharray:6_4]", "stroke-muted [stroke-dasharray:2_4]"];

export const stroke = (index: number) => STROKES[index] ?? "stroke-muted";
