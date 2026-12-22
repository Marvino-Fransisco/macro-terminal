import { defineError } from "@/shared-kernel/domain/errors/error-definition";
import { MAX_NOTE_LENGTH } from "../constants/limits";

export const NoteError = {
  tooLong: defineError(
    "Validation",
    "Workspace.Note.TooLong",
    `A note is at most ${MAX_NOTE_LENGTH} characters long.`,
  ),
};
