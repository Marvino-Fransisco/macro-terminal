import { defineError } from "@/shared-kernel/domain/errors/error-definition";

export const UserIdentityError = {
  invalidProvider: defineError(
    "Validation",
    "Identity.UserIdentity.InvalidProvider",
    "The sign-in provider is not supported.",
  ),
};
