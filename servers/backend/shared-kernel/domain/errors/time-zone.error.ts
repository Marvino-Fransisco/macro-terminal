import { defineError } from "./error-definition";
import { MAX_TIME_ZONE_LENGTH } from "../constants/time-zone";

export const TimeZoneError = {
  invalid: defineError("Validation", "TimeZone.Invalid", "The time zone is not valid."),
  tooLong: defineError(
    "Validation",
    "TimeZone.TooLong",
    `Time zone must be at most ${MAX_TIME_ZONE_LENGTH} characters long.`,
  ),
};
