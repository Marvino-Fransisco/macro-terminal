import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { MacroError } from "../errors/macro.error";
import { FREQUENCIES, type Frequency } from "../enumerations/frequency";

export function createFrequency(value: string): Frequency {
  if (!FREQUENCIES.includes(value as Frequency)) {
    throw new ErrorException(MacroError.invalidFrequency).with({ value });
  }

  return value as Frequency;
}
