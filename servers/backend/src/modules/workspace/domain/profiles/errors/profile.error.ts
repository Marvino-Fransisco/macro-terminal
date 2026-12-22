import { defineError } from "@/shared-kernel/domain/errors/error-definition";
import {
  MAX_ALERTS,
  MAX_HIDDEN_SOURCES,
  MAX_KEYWORD_LENGTH,
  MAX_KEYWORDS,
  MAX_PINS,
  MAX_REFERENCE_LENGTH,
  MAX_WATCHLIST_SIZE,
} from "../constants/profile";

export const ProfileError = {
  watchlistFull: defineError(
    "Validation",
    "Workspace.Profile.WatchlistFull",
    `A watchlist holds at most ${MAX_WATCHLIST_SIZE} tickers.`,
  ),
  tooManyPins: defineError(
    "Validation",
    "Workspace.Profile.TooManyPins",
    `A dashboard holds at most ${MAX_PINS} tiles.`,
  ),
  tooManyAlerts: defineError(
    "Validation",
    "Workspace.Profile.TooManyAlerts",
    `At most ${MAX_ALERTS} alerts can be set.`,
  ),
  tooManyKeywords: defineError(
    "Validation",
    "Workspace.Profile.TooManyKeywords",
    `At most ${MAX_KEYWORDS} keywords and ${MAX_HIDDEN_SOURCES} hidden sources can be set.`,
  ),
  invalidKeyword: defineError(
    "Validation",
    "Workspace.Profile.InvalidKeyword",
    `A keyword or source is 1 to ${MAX_KEYWORD_LENGTH} characters long.`,
  ),
  invalidReference: defineError(
    "Validation",
    "Workspace.Profile.InvalidReference",
    `A tile or alert names what it shows in 1 to ${MAX_REFERENCE_LENGTH} characters.`,
  ),
  invalidChoice: defineError(
    "Validation",
    "Workspace.Profile.InvalidChoice",
    "A tile is an indicator, gauge or chart, and an alert fires above or below its level.",
  ),
  invalidThreshold: defineError(
    "Validation",
    "Workspace.Profile.InvalidThreshold",
    "An alert level must be a number.",
  ),
};
