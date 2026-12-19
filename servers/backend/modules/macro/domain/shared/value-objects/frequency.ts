import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { MacroError } from "../errors/macro.error";
import { FREQUENCIES } from "../constants/frequency";

export type Frequency = typeof FREQUENCIES[number];

export function createFrequency(value: string): Frequency {
  if (!FREQUENCIES.includes(value as Frequency)) {
    throw new ErrorException(MacroError.invalidFrequency).with({ value });
  }
  return value as Frequency;
}
