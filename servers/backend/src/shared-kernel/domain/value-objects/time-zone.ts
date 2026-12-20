import { ErrorException } from "../errors/error-exception";
import { TimeZoneError } from "../errors/time-zone.error";
import { MAX_TIME_ZONE_LENGTH } from "../constants/time-zone";

export type TimeZone = string & {
  readonly __brand: "TimeZone";
};

export function createTimeZone(value: string): TimeZone {
  const normalized = value.trim();

  if (normalized.length > MAX_TIME_ZONE_LENGTH) {
    throw new ErrorException(TimeZoneError.tooLong);
  }

  try {
    Intl.DateTimeFormat(undefined, {
      timeZone: normalized,
    });

    return normalized as TimeZone;
  } catch {
    throw new ErrorException(TimeZoneError.invalid);
  }
}
