import { createTimedCache } from "@/platform/caching/timed-cache";
import {
  createProviderHttpClient,
  type ProviderHttpClient,
} from "@/platform/fetching/provider-http-client";
import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import type { AuctionSource } from "../../../application/common/contracts/outbound/auction-source";
import {
  AUCTIONS_LIFETIME_MS,
  AUCTIONS_RETRY_MS,
  COUPON_TYPES,
  DAYS_PARAMETER,
  RESULT_DAYS,
  RESULTS_PATH,
  TYPE_PARAMETER,
  UPCOMING_PATH,
} from "../constants/treasury-direct";
import { treasuryDirectSecuritiesResponseSchema } from "./dtos/response/treasury-direct-securities.response";
import { toSecuritiesUrl, toTreasuryAuctions } from "./mappers/treasury-direct-auction.mapper";

export function createTreasuryDirectAuctionSource(
  baseUrl: string,
  clock: Clock,
  http: ProviderHttpClient = createProviderHttpClient({ clock }),
): AuctionSource {
  const upcoming = createTimedCache(
    async () =>
      toTreasuryAuctions(
        treasuryDirectSecuritiesResponseSchema.parse(
          await http.jsonAsync(toSecuritiesUrl(baseUrl, UPCOMING_PATH, {})),
        ),
      ),
    AUCTIONS_LIFETIME_MS,
    AUCTIONS_RETRY_MS,
    clock,
  );

  const results = createTimedCache(
    async () => {
      const lists = await Promise.all(
        COUPON_TYPES.map(async (type) =>
          treasuryDirectSecuritiesResponseSchema.parse(
            await http.jsonAsync(
              toSecuritiesUrl(baseUrl, RESULTS_PATH, {
                [DAYS_PARAMETER]: RESULT_DAYS,
                [TYPE_PARAMETER]: type,
              }),
            ),
          ),
        ),
      );

      return toTreasuryAuctions(lists.flat());
    },
    AUCTIONS_LIFETIME_MS,
    AUCTIONS_RETRY_MS,
    clock,
  );

  return {
    listUpcomingAsync: () => upcoming.getAsync(),
    listResultsAsync: () => results.getAsync(),
  };
}
