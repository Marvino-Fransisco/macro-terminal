import { defineError } from "./error-definition";
import { NAME_MAX_LENGTH } from "../constants/name";

export const NameError = {
  invalid: defineError(
    "Validation",
    "Name.Invalid",
    `Name must be between 1 and ${NAME_MAX_LENGTH} characters long.`,
  ),
};
