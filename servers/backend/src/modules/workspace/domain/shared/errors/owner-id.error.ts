import { defineError } from "@/shared-kernel/domain/errors/error-definition";

export const OwnerIdError = {
  invalid: defineError("Validation", "Workspace.OwnerId.Invalid", "The owner is not valid."),
};
