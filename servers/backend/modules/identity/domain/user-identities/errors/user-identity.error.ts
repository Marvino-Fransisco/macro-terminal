import { defineError } from "@/shared-kernel/domain/errors/error-definition";

export const UserIdentityError = {
  invalidProvider: defineError("Validation", "UserIdentity.InvalidProvider", "The sign-in provider is not supported."),
};
