import { defineError } from "@/shared-kernel/domain/errors/error-definition";

export const UserCredentialError = {
  passwordMismatch: defineError("Validation", "UserCredential.PasswordMismatch", "The passwords do not match."),
};
