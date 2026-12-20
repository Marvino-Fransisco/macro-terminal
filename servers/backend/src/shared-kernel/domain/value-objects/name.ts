import { ErrorException } from "../errors/error-exception";
import { NameError } from "../errors/name.error";
import { NAME_MAX_LENGTH } from "../constants/name";

export type Name = string & { readonly __brand: "Name" };

export function createName(value: string): Name {
  const normalized = value.trim();

  if (normalized.length === 0 || normalized.length > NAME_MAX_LENGTH) {
    throw new ErrorException(NameError.invalid).with({ value });
  }

  return normalized as Name;
}
