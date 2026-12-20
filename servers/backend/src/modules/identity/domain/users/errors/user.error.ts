import { defineError } from "@/shared-kernel/domain/errors/error-definition";
import { MAX_DISPLAY_NAME_LENGTH, MIN_DISPLAY_NAME_LENGTH } from "../constants/display-name";
import { MAX_USERNAME_LENGTH, MIN_USERNAME_LENGTH } from "../constants/username";

export const UserError = {
  invalidDisplayName: defineError(
    "Validation",
    "Identity.User.InvalidDisplayName",
    `Display name must be between ${MIN_DISPLAY_NAME_LENGTH} and ${MAX_DISPLAY_NAME_LENGTH} characters long.`,
  ),
  invalidEmail: defineError("Validation", "Identity.User.InvalidEmail", "The email is not valid."),
  invalidUsername: defineError(
    "Validation",
    "Identity.User.InvalidUsername",
    `Username must be between ${MIN_USERNAME_LENGTH} and ${MAX_USERNAME_LENGTH} characters long.`,
  ),
  emailTaken: defineError("Conflict", "Identity.User.EmailTaken", "The email is already taken."),
  usernameTaken: defineError(
    "Conflict",
    "Identity.User.UsernameTaken",
    "The username is already taken.",
  ),
};
