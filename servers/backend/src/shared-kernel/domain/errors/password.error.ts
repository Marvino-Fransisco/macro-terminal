import { defineError } from "./error-definition";
import { MIN_PASSWORD_LENGTH } from "../constants/password";

export const PasswordError = {
  invalid: defineError(
    "Validation",
    "Password.Invalid",
    `Password must have at least ${MIN_PASSWORD_LENGTH} characters, with a letter, a number and a symbol.`,
  ),
};
