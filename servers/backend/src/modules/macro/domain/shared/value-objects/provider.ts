import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { MacroError } from "../errors/macro.error";
import { PROVIDERS, type Provider } from "../enumerations/provider";

export function createProvider(value: string): Provider {
  if (!PROVIDERS.includes(value as Provider)) {
    throw new ErrorException(MacroError.invalidProvider).with({ value });
  }

  return value as Provider;
}
