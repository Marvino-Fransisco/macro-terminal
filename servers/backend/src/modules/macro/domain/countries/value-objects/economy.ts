import {
  CURRENCIES_BY_ISO3,
  EURO,
  EURO_AREA_ISO3,
  EURO_MEMBERS,
  MAJOR_CURRENCIES,
  PEGS,
} from "../constants/economies";

export type Economy = {
  readonly iso3: string;
  readonly currency: string | null;
  readonly rateIso3: string;
  readonly isMajor: boolean;
  readonly peg: string | null;
};

export function findEconomy(iso3: string): Economy {
  const isEuroMember = EURO_MEMBERS.has(iso3);
  const currency = isEuroMember ? EURO : (CURRENCIES_BY_ISO3.get(iso3) ?? null);

  return {
    iso3,
    currency,
    rateIso3: isEuroMember ? EURO_AREA_ISO3 : iso3,
    isMajor: currency !== null && MAJOR_CURRENCIES.has(currency),
    peg: currency === null ? null : (PEGS.get(currency) ?? null),
  };
}
