import type { Provider } from "../../../../domain/shared/value-objects/provider";
import type { MacroDataProvider } from "./macro-data-provider";

export type MacroDataProviderResolver = (provider: Provider) => MacroDataProvider;
