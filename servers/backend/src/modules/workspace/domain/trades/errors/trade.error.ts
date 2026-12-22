import { defineError } from "@/shared-kernel/domain/errors/error-definition";

export const TradeError = {
  notFound: defineError("NotFound", "Workspace.Trade.NotFound", "The trade was not found."),
  invalidAmount: defineError(
    "Validation",
    "Workspace.Trade.InvalidAmount",
    "Quantity and price must be numbers above zero.",
  ),
  invalidSide: defineError(
    "Validation",
    "Workspace.Trade.InvalidSide",
    "A trade is long or short.",
  ),
  invalidDay: defineError(
    "Validation",
    "Workspace.Trade.InvalidDay",
    "A day is written as YYYY-MM-DD.",
  ),
  alreadyClosed: defineError(
    "BusinessRule",
    "Workspace.Trade.AlreadyClosed",
    "This trade is already closed.",
  ),
  exitBeforeEntry: defineError(
    "BusinessRule",
    "Workspace.Trade.ExitBeforeEntry",
    "A trade cannot be closed before the day it was opened.",
  ),
};
