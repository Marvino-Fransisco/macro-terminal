import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { MAX_OWNER_ID_LENGTH } from "../constants/limits";
import { OwnerIdError } from "../errors/owner-id.error";

export function createOwnerId(value: string): string {
  if (value === "" || value.length > MAX_OWNER_ID_LENGTH) {
    throw new ErrorException(OwnerIdError.invalid);
  }

  return value;
}
