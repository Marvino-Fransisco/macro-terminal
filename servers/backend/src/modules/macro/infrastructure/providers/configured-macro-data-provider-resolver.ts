import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { ProviderError } from "../../application/common/errors/provider.error";
import type { MacroDataProvider } from "../../application/common/contracts/outbound/macro-data-provider";
import type { MacroDataProviderResolver } from "../../application/common/contracts/outbound/macro-data-provider-resolver";
import type { Provider } from "../../domain/shared/enumerations/provider";

export function createConfiguredMacroDataProviderResolver(
  providers: Partial<Record<Provider, MacroDataProvider>>,
): MacroDataProviderResolver {
  return (provider) => {
    const adapter = providers[provider];

    if (!adapter) {
      throw new ErrorException(ProviderError.notConfigured).with({ provider });
    }

    return adapter;
  };
}
