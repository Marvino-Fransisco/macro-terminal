import type { MacroDataProvider } from "../../application/common/contracts/outbound/macro-data-provider";
import type { Provider } from "../../domain/shared/value-objects/provider";

export type ProviderRegistry = (provider: Provider) => MacroDataProvider;

export function createProviderRegistry(providers: Partial<Record<Provider, MacroDataProvider>>): ProviderRegistry {
  return (provider) => {
    const adapter = providers[provider];
    if (!adapter) throw new Error(`Provider is not configured: ${provider}`);

    return adapter;
  };
}
