import { createFredProvider } from "@/modules/macro/infrastructure/fred/fred-macro-data-provider";
import { createProviderRegistry } from "@/modules/macro/infrastructure/providers/provider-registry";
import { createWorldBankProvider } from "@/modules/macro/infrastructure/world-bank/world-bank-macro-data-provider";
import type { Env } from "@/platform/configuration/configurations/env.options";

export function createProviders(env: Env) {
  const worldbank = createWorldBankProvider(env.WORLD_BANK_API_URL);
  const fred = env.FRED_API_KEY ? createFredProvider(env.FRED_API_KEY, env.FRED_API_URL) : undefined;
  return { worldbank, fred, resolve: createProviderRegistry({ worldbank, ...(fred ? { fred } : {}) }) };
}
