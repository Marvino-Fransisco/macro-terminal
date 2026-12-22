import type { ProfileSettings } from "../../../domain/profiles/value-objects/profile-settings";
import type { ProfileResponse } from "../dtos/response/profile.response";

export const toProfileResponse = ({
  watchlist,
  pins,
  alerts,
  hiddenSources,
  followedKeywords,
  mutedKeywords,
}: ProfileSettings): ProfileResponse => ({
  watchlist,
  pins,
  alerts,
  hiddenSources,
  followedKeywords,
  mutedKeywords,
});
