import { createFredMacroDataProvider } from "@/modules/macro/infrastructure/fred/v1/fred-macro-data-provider";
import { createBlsMacroDataProvider } from "@/modules/macro/infrastructure/bls/v2/bls-macro-data-provider";
import { createConfiguredMacroDataProviderResolver } from "@/modules/macro/infrastructure/providers/configured-macro-data-provider-resolver";
import { createWorldBankMacroDataProvider } from "@/modules/macro/infrastructure/world-bank/v1/world-bank-macro-data-provider";
import type { Env } from "@/platform/configuration/configurations/env.options";

export function createProviders(env: Env) {
  const worldbank = createWorldBankMacroDataProvider(env.WORLD_BANK_API_URL);

  const fred = env.FRED_API_KEY
    ? createFredMacroDataProvider(env.FRED_API_KEY, env.FRED_API_URL)
    : undefined;

  const bls = createBlsMacroDataProvider(env.BLS_API_URL, env.BLS_API_KEY);

  return {
    worldbank,
    fred,
    countrySource: worldbank,
    resolve: createConfiguredMacroDataProviderResolver({
      worldbank,
      bls,
      ...(fred ? { fred } : {}),
    }),
  };
}
