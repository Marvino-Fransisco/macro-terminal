import { DAY_MS, ISO_DATE_LENGTH } from "../constants/time";
import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { MacroError } from "../errors/macro.error";

export type PeriodDate = string & { readonly __brand: "PeriodDate" };

export function createPeriodDate(value: string): PeriodDate {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    throw new ErrorException(MacroError.invalidDate).with({ value });
  }

  const parsed = new Date(`${value}T00:00:00Z`);

  if (
    !Number.isFinite(parsed.getTime()) ||
    parsed.toISOString().slice(0, ISO_DATE_LENGTH) !== value
  ) {
    throw new ErrorException(MacroError.invalidDate).with({ value });
  }

  return value as PeriodDate;
}

export function daysBefore(date: PeriodDate, days: number): PeriodDate {
  return toPeriodDate(new Date(Date.parse(date) - days * DAY_MS));
}

export function toPeriodDate(moment: Date): PeriodDate {
  return createPeriodDate(moment.toISOString().slice(0, ISO_DATE_LENGTH));
}
