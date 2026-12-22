import { FUNDS } from "../constants/funds";
import type { FundResponse } from "../dtos/response/fund.response";

export function createListFundsHandler() {
  return {
    async handleAsync(): Promise<FundResponse[]> {
      return FUNDS.map((fund) => ({ ...fund }));
    },
  };
}
