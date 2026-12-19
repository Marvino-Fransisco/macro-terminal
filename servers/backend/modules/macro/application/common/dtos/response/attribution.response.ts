import type { Provider } from "../../../../domain/shared/value-objects/provider";

export type AttributionResponse = {
  provider: Provider;
  notice: string;
  termsUrl: string | null;
  changes: string;
}
