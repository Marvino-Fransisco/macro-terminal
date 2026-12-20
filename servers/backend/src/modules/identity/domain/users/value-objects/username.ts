import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { UserError } from "../errors/user.error";
import { MAX_USERNAME_LENGTH, MIN_USERNAME_LENGTH } from "../constants/username";

export type Username = string & {
  readonly __brand: "Username";
};

export function createUsername(value: string): Username {
  const normalized = value.trim();

  if (normalized.length < MIN_USERNAME_LENGTH || normalized.length > MAX_USERNAME_LENGTH) {
    throw new ErrorException(UserError.invalidUsername);
  }

  return normalized as Username;
}
