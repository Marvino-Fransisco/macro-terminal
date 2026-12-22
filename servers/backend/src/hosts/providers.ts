import { createFredMacroDataProvider } from "@/modules/macro/infrastructure/fred/v1/fred-macro-data-provider";
import { createBisMacroDataProvider } from "@/modules/macro/infrastructure/bis/v2/bis-macro-data-provider";
import { createBlsMacroDataProvider } from "@/modules/macro/infrastructure/bls/v2/bls-macro-data-provider";
import { createConfiguredMacroDataProviderResolver } from "@/modules/macro/infrastructure/providers/configured-macro-data-provider-resolver";
import { createTreasuryMacroDataProvider } from "@/modules/macro/infrastructure/treasury/v1/treasury-macro-data-provider";
import { createWorldBankMacroDataProvider } from "@/modules/macro/infrastructure/world-bank/v1/world-bank-macro-data-provider";
import { createFederalReservePolicyMeetingSource } from "@/modules/macro/infrastructure/federal-reserve/v1/federal-reserve-policy-meeting-source";
import { createFredReleaseHistorySource } from "@/modules/macro/infrastructure/fred/v1/fred-release-history-source";
import { createKenFrenchIndustryReturnsSource } from "@/modules/macro/infrastructure/ken-french/v1/ken-french-industry-returns-source";
import { createTreasuryDirectAuctionSource } from "@/modules/macro/infrastructure/treasury-direct/v1/treasury-direct-auction-source";
import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import type { Env } from "@/platform/configuration/configurations/env.options";

export function createProviders(env: Env, clock: Clock) {
  const worldbank = createWorldBankMacroDataProvider(env.WORLD_BANK_API_URL);

  const fred = env.FRED_API_KEY
    ? createFredMacroDataProvider(env.FRED_API_KEY, env.FRED_API_URL)
    : undefined;

  const bls = createBlsMacroDataProvider(env.BLS_API_URL, env.BLS_API_KEY);

  return {
    worldbank,
    fred,
    countrySource: worldbank,
    industryReturns: createKenFrenchIndustryReturnsSource(env.KEN_FRENCH_URL, clock),
    policyMeetings: createFederalReservePolicyMeetingSource(env.FEDERAL_RESERVE_URL, clock),
    auctions: createTreasuryDirectAuctionSource(env.TREASURY_DIRECT_URL, clock),
    releaseHistory: env.FRED_API_KEY
      ? createFredReleaseHistorySource(env.FRED_API_KEY, env.FRED_API_URL, clock)
      : undefined,
    resolve: createConfiguredMacroDataProviderResolver({
      worldbank,
      bls,
      treasury: createTreasuryMacroDataProvider(env.TREASURY_API_URL),
      bis: createBisMacroDataProvider(env.BIS_API_URL),
      ...(fred ? { fred } : {}),
    }),
  };
}
