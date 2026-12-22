import { parseProviderNumber } from "@/platform/fetching/provider-http-client";
import type { InsiderTrade } from "../../../../domain/shared/value-objects/insider-trade";
import { TRUE_FLAGS } from "../../constants/sec";
import type { SecOwnershipResponse } from "../dtos/response/sec-ownership.response";

type Owner = SecOwnershipResponse["ownershipDocument"]["reportingOwner"][number];

function toRole(owner: Owner | undefined): string {
  const relationship = owner?.reportingOwnerRelationship;
  const isSet = (flag: string | undefined) => TRUE_FLAGS.has((flag ?? "").trim().toLowerCase());

  if (isSet(relationship?.isOfficer)) {
    return relationship?.officerTitle?.trim() || "Officer";
  }

  if (isSet(relationship?.isDirector)) {
    return "Director";
  }

  return isSet(relationship?.isTenPercentOwner) ? "Owner of 10% or more" : "Insider";
}

export function toInsiderTrades(
  { ownershipDocument }: SecOwnershipResponse,
  filedOn: string,
): InsiderTrade[] {
  const [owner] = ownershipDocument.reportingOwner;
  const insider = owner?.reportingOwnerId.rptOwnerName.trim() ?? "";
  const role = toRole(owner);

  return (ownershipDocument.nonDerivativeTable?.nonDerivativeTransaction ?? []).flatMap(
    ({ transactionDate, transactionCoding, transactionAmounts, postTransactionAmounts }) => {
      const shares = parseProviderNumber(transactionAmounts?.transactionShares?.value);
      const tradedOn = transactionDate?.value?.trim();
      const price = parseProviderNumber(transactionAmounts?.transactionPricePerShare?.value);

      return shares === undefined || !tradedOn
        ? []
        : [
            {
              filedOn,
              tradedOn,
              insider,
              role,
              code: transactionCoding?.transactionCode?.trim() ?? "",
              shares,
              price: price === undefined || price === 0 ? null : price,
              sharesAfter:
                parseProviderNumber(
                  postTransactionAmounts?.sharesOwnedFollowingTransaction?.value,
                ) ?? null,
            },
          ];
    },
  );
}
