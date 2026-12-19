import { MIN_PASSWORD_LENGTH } from "../constants/password";
import { ErrorException } from "../errors/error-exception";
import { PasswordError } from "../errors/password.error";

export type Password = string & {
  readonly __brand: "Password";
};

export function createPassword(value: string): Password {
  const isLengthValid = value.length >= MIN_PASSWORD_LENGTH;
  const hasLetter = /[A-Za-z]/.test(value);
  const hasNumber = /\d/.test(value);
  const hasSymbol = /[^A-Za-z0-9]/.test(value);

  if (!isLengthValid || !hasLetter || !hasNumber || !hasSymbol) {
    throw new ErrorException(PasswordError.invalid);
  }

  return value as Password;
}
