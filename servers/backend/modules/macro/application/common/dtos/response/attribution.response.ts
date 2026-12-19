import type { Provider } from "../../../../domain/shared/enumerations/provider";

export type AttributionResponse = {
  provider: Provider;
  notice: string;
  termsUrl: string | null;
  changes: string;
};
