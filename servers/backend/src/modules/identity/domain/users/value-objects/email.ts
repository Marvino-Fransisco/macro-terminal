import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { UserError } from "../errors/user.error";
import { MAX_EMAIL_LENGTH } from "../constants/email";

export type Email = string & {
  readonly __brand: "Email";
};

export function createEmail(value: string): Email {
  const normalized = value.trim().toLowerCase();

  if (normalized.length > MAX_EMAIL_LENGTH || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) {
    throw new ErrorException(UserError.invalidEmail);
  }

  return normalized as Email;
}
