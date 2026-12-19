import { defineError } from "@/shared-kernel/domain/errors/error-definition";

export const UserCredentialError = {
  passwordMismatch: defineError(
    "Validation",
    "Identity.UserCredential.PasswordMismatch",
    "The passwords do not match.",
  ),
};
