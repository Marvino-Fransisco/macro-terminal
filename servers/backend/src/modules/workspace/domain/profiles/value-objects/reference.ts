import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { MAX_REFERENCE_LENGTH } from "../constants/profile";
import { ProfileError } from "../errors/profile.error";

export function createReference(value: string): string {
  const normalized = value.trim();

  if (normalized === "" || normalized.length > MAX_REFERENCE_LENGTH) {
    throw new ErrorException(ProfileError.invalidReference).with({ value });
  }

  return normalized;
}
