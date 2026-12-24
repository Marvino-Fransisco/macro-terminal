import { createProviderHttpClient } from "@/platform/fetching/provider-http-client";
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

const REQUEST_INTERVAL_MS = { bis: 2000, bls: 2000, treasury: 1000, worldbank: 1000, fred: 1000 };

export function createProviders(env: Env, clock: Clock) {
  const http = (provider: keyof typeof REQUEST_INTERVAL_MS) =>
    createProviderHttpClient({ clock, minIntervalMs: REQUEST_INTERVAL_MS[provider] });

  const worldbank = createWorldBankMacroDataProvider(
    env.WORLD_BANK_API_URL,
    http("worldbank"),
    clock,
  );

  const fred = env.FRED_API_KEY
    ? createFredMacroDataProvider(env.FRED_API_KEY, env.FRED_API_URL, http("fred"))
    : undefined;

  const adapters = {
    worldbank,
    bls: createBlsMacroDataProvider(env.BLS_API_URL, env.BLS_API_KEY, http("bls"), clock),
    treasury: createTreasuryMacroDataProvider(env.TREASURY_API_URL, http("treasury"), clock),
    bis: createBisMacroDataProvider(env.BIS_API_URL, http("bis")),
    ...(fred ? { fred } : {}),
  };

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
    ingestionProviders: Object.keys(adapters) as (keyof typeof adapters)[],
    resolve: createConfiguredMacroDataProviderResolver(adapters),
  };
}
