export function formatMove(value: number): string {
  const text = value.toFixed(2);

  return `${Number(text) > 0 ? "+" : ""}${Number(text) === 0 ? "0.00" : text}%`;
}

const OUTCOMES: Record<string, string> = {
  higher: "Higher than the month before",
  same: "Same as the month before",
  lower: "Lower than the month before",
  raised: "Raised the rate",
  held: "Kept the rate",
  cut: "Cut the rate",
};

export const outcomeLabel = (outcome: string) => OUTCOMES[outcome] ?? outcome;

const TRILLION = 1_000_000_000_000;
const BILLION = 1_000_000_000;
const MILLION = 1_000_000;
const DAY_MS = 86_400_000;
const DAY_LENGTH = 10;

export function formatMoney(value: number | null): string {
  if (value === null) {
    return "–";
  }

  const size = Math.abs(value);
  const sign = value < 0 ? "-" : "";

  if (size >= TRILLION) {
    return `${sign}$${(size / TRILLION).toFixed(2)} tn`;
  }

  if (size >= BILLION) {
    return `${sign}$${(size / BILLION).toFixed(1)} bn`;
  }

  return size >= MILLION
    ? `${sign}$${(size / MILLION).toFixed(0)} m`
    : `${sign}$${size.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;
}

export const formatShare = (value: number | null) => (value === null ? "–" : `${value.toFixed(1)}%`);
export const formatMultiple = (value: number | null) => (value === null ? "–" : `${value.toFixed(1)}×`);
export const formatCount = (value: number) => value.toLocaleString("en-US", { maximumFractionDigits: 0 });
export const companyPath = (ticker: string) => `/stocks/company?${new URLSearchParams({ ticker }).toString()}`;

const EXCHANGES: Record<string, string> = { nasdaq: "NASDAQ", nyse: "NYSE" };

export function chartSymbol(ticker: string, exchange = ""): string {
  const prefix = EXCHANGES[exchange.toLowerCase()];

  return `${prefix ? `${prefix}:` : ""}${ticker.replaceAll("-", ".")}`;
}

export function daysUntil(day: string): number {
  const today = Date.parse(new Date().toISOString().slice(0, DAY_LENGTH));

  return Math.round((Date.parse(day) - today) / DAY_MS);
}
