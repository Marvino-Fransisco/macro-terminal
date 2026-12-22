import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { createNote } from "../../shared/value-objects/note";
import { ALERT_DIRECTIONS, type AlertDirection } from "../enumerations/alert-direction";
import { ProfileError } from "../errors/profile.error";
import { createReference } from "./reference";

export type AlertRule = {
  readonly target: string;
  readonly direction: AlertDirection;
  readonly threshold: number;
  readonly note: string | null;
};

export function createAlertRule(
  target: string,
  direction: string,
  threshold: number,
  note: string | null | undefined,
): AlertRule {
  const known = ALERT_DIRECTIONS.find((item) => item === direction);

  if (!known) {
    throw new ErrorException(ProfileError.invalidChoice).with({ direction });
  }

  if (!Number.isFinite(threshold)) {
    throw new ErrorException(ProfileError.invalidThreshold);
  }

  return { target: createReference(target), direction: known, threshold, note: createNote(note) };
}
