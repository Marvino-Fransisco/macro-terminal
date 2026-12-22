import type { TreasuryAuction } from "../../../../domain/shared/value-objects/treasury-auction";
import {
  COUPON_KINDS,
  DAY_LENGTH,
  FORMAT_PARAMETER,
  JSON_FORMAT,
  YES,
} from "../../constants/treasury-direct";
import type { TreasuryDirectSecuritiesResponse } from "../dtos/response/treasury-direct-securities.response";

const toNumber = (text: string): number | null => {
  const value = Number(text);

  return text.trim() === "" || !Number.isFinite(value) ? null : value;
};

export const toTreasuryAuctions = (rows: TreasuryDirectSecuritiesResponse): TreasuryAuction[] =>
  rows
    .filter(({ type }) => COUPON_KINDS.includes(type))
    .map((row) => ({
      auctionDate: row.competitiveAuctionCloseDate.slice(0, DAY_LENGTH),
      issueDate: row.issueDate.slice(0, DAY_LENGTH),
      kind: row.type,
      term: row.originalSecurityTerm || row.securityTerm,
      isReopening: row.reopening === YES,
      amount: toNumber(row.offeringAmount),
      yield: toNumber(row.highYield),
      bidToCover: toNumber(row.bidToCoverRatio),
    }));

export function toSecuritiesUrl(
  baseUrl: string,
  path: string,
  parameters: Readonly<Record<string, string>>,
): URL {
  const address = new URL(path, baseUrl);

  address.searchParams.set(FORMAT_PARAMETER, JSON_FORMAT);
  Object.entries(parameters).forEach(([name, value]) => address.searchParams.set(name, value));

  return address;
}
