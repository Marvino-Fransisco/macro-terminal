import type { BaseEntity } from "@/shared-kernel/domain/entities/base-entity";
import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { createTickerSymbol } from "../shared/value-objects/ticker-symbol";
import {
  MAX_ALERTS,
  MAX_HIDDEN_SOURCES,
  MAX_KEYWORDS,
  MAX_PINS,
  MAX_SOURCE_LENGTH,
  MAX_WATCHLIST_SIZE,
} from "./constants/profile";
import { ProfileError } from "./errors/profile.error";
import { createAlertRule } from "./value-objects/alert-rule";
import { createDashboardPin } from "./value-objects/dashboard-pin";
import { createKeywords } from "./value-objects/keywords";
import { EMPTY_SETTINGS } from "./constants/empty-settings";
import { createOwnerId } from "../shared/value-objects/owner-id";
import type { ProfileDraft, ProfileSettings } from "./value-objects/profile-settings";

export type Profile = BaseEntity & ProfileSettings & { readonly ownerId: string };

export function createProfile(id: string, ownerId: string, now: Date): Profile {
  return {
    id,
    createdAt: now,
    updatedAt: now,
    deletedAt: null,
    ownerId: createOwnerId(ownerId),
    ...EMPTY_SETTINGS,
  };
}

export function changeProfile(profile: Profile, settings: ProfileDraft, now: Date): Profile {
  const watchlist = [...new Set(settings.watchlist.map(createTickerSymbol))];

  const pins = new Map(
    settings.pins
      .map(({ kind, reference }) => createDashboardPin(kind, reference))
      .map((pin) => [`${pin.kind}:${pin.reference}`, pin]),
  );

  if (watchlist.length > MAX_WATCHLIST_SIZE) {
    throw new ErrorException(ProfileError.watchlistFull);
  }

  if (pins.size > MAX_PINS) {
    throw new ErrorException(ProfileError.tooManyPins);
  }

  if (settings.alerts.length > MAX_ALERTS) {
    throw new ErrorException(ProfileError.tooManyAlerts);
  }

  return {
    ...profile,
    updatedAt: now,
    watchlist,
    pins: [...pins.values()],
    alerts: settings.alerts.map(({ target, direction, threshold, note }) =>
      createAlertRule(target, direction, threshold, note),
    ),
    hiddenSources: createKeywords(settings.hiddenSources, MAX_HIDDEN_SOURCES, MAX_SOURCE_LENGTH),
    followedKeywords: createKeywords(settings.followedKeywords, MAX_KEYWORDS),
    mutedKeywords: createKeywords(settings.mutedKeywords, MAX_KEYWORDS),
  };
}
