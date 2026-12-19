import type { Provider } from "../../../../domain/shared/enumerations/provider";
import type { MacroDataProvider } from "./macro-data-provider";

export type MacroDataProviderResolver = (provider: Provider) => MacroDataProvider;
