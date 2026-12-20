import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { SeriesError } from "../errors/series.error";

export type Priority = number & { readonly __brand: "Priority" };

export function createPriority(value: number): Priority {
  if (!Number.isInteger(value) || value < 1) {
    throw new ErrorException(SeriesError.invalidPriority).with({ value });
  }

  return value as Priority;
}
