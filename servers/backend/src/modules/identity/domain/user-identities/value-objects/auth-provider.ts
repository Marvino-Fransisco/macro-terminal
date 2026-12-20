import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { UserIdentityError } from "../errors/user-identity.error";

export type AuthProvider = "google";

export function createProvider(value: string): AuthProvider {
  const normalizedValue = value.toLowerCase();

  if (normalizedValue !== "google") {
    throw new ErrorException(UserIdentityError.invalidProvider);
  }

  return normalizedValue as AuthProvider;
}
