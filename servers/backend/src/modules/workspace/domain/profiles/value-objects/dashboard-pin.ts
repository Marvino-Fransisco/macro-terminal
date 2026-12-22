import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { createTickerSymbol } from "../../shared/value-objects/ticker-symbol";
import { PIN_KINDS, type PinKind } from "../enumerations/pin-kind";
import { ProfileError } from "../errors/profile.error";
import { createReference } from "./reference";

export type DashboardPin = {
  readonly kind: PinKind;
  readonly reference: string;
};

export function createDashboardPin(kind: string, reference: string): DashboardPin {
  const known = PIN_KINDS.find((item) => item === kind);

  if (!known) {
    throw new ErrorException(ProfileError.invalidChoice).with({ kind });
  }

  return {
    kind: known,
    reference: known === "chart" ? createTickerSymbol(reference) : createReference(reference),
  };
}
