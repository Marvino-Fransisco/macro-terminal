import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { MAX_NOTE_LENGTH } from "../constants/limits";
import { NoteError } from "../errors/note.error";

export function createNote(value: string | null | undefined): string | null {
  const normalized = (value ?? "").trim();

  if (normalized.length > MAX_NOTE_LENGTH) {
    throw new ErrorException(NoteError.tooLong);
  }

  return normalized === "" ? null : normalized;
}
