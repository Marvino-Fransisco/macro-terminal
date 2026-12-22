import type { ProfileSettings } from "../value-objects/profile-settings";

export const EMPTY_SETTINGS: ProfileSettings = {
  watchlist: [],
  pins: [],
  alerts: [],
  hiddenSources: [],
  followedKeywords: [],
  mutedKeywords: [],
};
