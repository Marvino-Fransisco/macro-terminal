const PERCENT = 100;

export const PRICE_PREFIX = "price:";

export const formatPrice = (value: number | null) =>
  value === null ? "–" : `$${value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export const formatChange = (value: number | null) =>
  value === null ? "–" : `${value > 0 ? "+" : ""}${value.toFixed(2)}%`;

export const againstAverage = (price: number | null, average: number | null) =>
  price === null || average === null || average <= 0 ? null : (PERCENT * (price - average)) / average;

export const stockPath = (ticker: string) => `/stocks/company?${new URLSearchParams({ ticker }).toString()}`;
