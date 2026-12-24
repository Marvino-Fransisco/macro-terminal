export { againstAverage, formatChange, formatPrice } from "@/lib/price-format";

export const PRICE_PREFIX = "price:";

export const stockPath = (ticker: string) => `/stocks/company?${new URLSearchParams({ ticker }).toString()}`;
