import { Elysia } from "elysia";
import { MacroValidationError } from "@/modules/macro/domain/shared/errors/macro-validation.error";
import { InvalidIndicatorCodeError } from "@/modules/macro/domain/indicators/errors/invalid-indicator-code.error";
import { InvalidPeriodDateError } from "@/modules/macro/domain/shared/errors/invalid-period-date.error";
import { InvalidCountryIso3Error } from "@/shared-kernel/domain/errors/country.error";

const badRequestErrors = [
  MacroValidationError,
  InvalidCountryIso3Error,
  InvalidIndicatorCodeError,
  InvalidPeriodDateError,
];

export const httpErrorPlugin = new Elysia({ name: "http-error" }).onError(
  { as: "global" },
  ({ error, code, set }) => {
    if (badRequestErrors.some((type) => error instanceof type)) {
      set.status = 400;
      return { error: (error as Error).message };
    }
    if (code === "VALIDATION") {
      set.status = 400;
      return { error: "Invalid request parameters" };
    }
    if (code === "NOT_FOUND") return;
    console.error("HTTP request failed", {
      code,
      error: error instanceof Error ? error.message : String(error),
    });
    set.status = 500;
    return { error: "Internal server error" };
  },
);
