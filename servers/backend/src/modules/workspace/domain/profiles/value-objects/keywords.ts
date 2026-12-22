import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { MAX_KEYWORD_LENGTH } from "../constants/profile";
import { ProfileError } from "../errors/profile.error";

export function createKeywords(
  values: readonly string[],
  limit: number,
  maxLength = MAX_KEYWORD_LENGTH,
): readonly string[] {
  const unique = new Map<string, string>();

  for (const value of values) {
    const normalized = value.trim().replaceAll(/\s+/g, " ");

    if (normalized === "" || normalized.length > maxLength) {
      throw new ErrorException(ProfileError.invalidKeyword).with({ value });
    }

    if (!unique.has(normalized.toLowerCase())) {
      unique.set(normalized.toLowerCase(), normalized);
    }
  }

  if (unique.size > limit) {
    throw new ErrorException(ProfileError.tooManyKeywords);
  }

  return [...unique.values()];
}
