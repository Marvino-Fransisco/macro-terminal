const CROWDED_LONG = 90;
const CROWDED_SHORT = 10;

export function describeCrowding(index: number | null): string {
  if (index === null) {
    return "No range yet";
  }

  if (index >= CROWDED_LONG) {
    return "Near the year's most bullish";
  }

  return index <= CROWDED_SHORT ? "Near the year's most bearish" : "Inside the usual range";
}

export const isCrowded = (index: number | null) => index !== null && (index >= CROWDED_LONG || index <= CROWDED_SHORT);

export const formatContracts = (value: number) => `${value > 0 ? "+" : ""}${value.toLocaleString("en-US")}`;
