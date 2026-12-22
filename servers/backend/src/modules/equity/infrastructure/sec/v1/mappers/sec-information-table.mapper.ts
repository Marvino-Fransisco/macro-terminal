import type { Holding } from "../../../../domain/shared/value-objects/portfolio";
import { OPTION_TYPES } from "../../constants/sec";
import type { SecInformationTableResponse } from "../dtos/response/sec-information-table.response";

export const toHoldings = ({ informationTable }: SecInformationTableResponse): Holding[] =>
  informationTable.infoTable
    .filter(({ putCall }) => !OPTION_TYPES.has((putCall ?? "").trim()))
    .map(({ nameOfIssuer, cusip, value, shrsOrPrnAmt }) => ({
      issuer: nameOfIssuer.trim(),
      cusip: cusip.trim().toUpperCase(),
      value,
      shares: shrsOrPrnAmt.sshPrnamt,
    }));
