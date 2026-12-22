import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import { EMPTY_SETTINGS } from "../../../domain/profiles/constants/empty-settings";
import type { GetProfileCriteria } from "../dtos/query/get-profile.criteria";
import type { GetProfileRequest } from "../dtos/request/get-profile.request";
import type { ProfileResponse } from "../dtos/response/profile.response";
import type { ProfileResult } from "../dtos/result/profile.result";
import { toProfileResponse } from "../mappers/profile.mapper";

export function createGetProfileHandler(
  getProfile: Query<GetProfileCriteria, ProfileResult | undefined>,
) {
  return {
    async handleAsync(request: GetProfileRequest, signal?: AbortSignal): Promise<ProfileResponse> {
      const profile = await getProfile.executeAsync({ ownerId: request.ownerId }, signal);

      return toProfileResponse(profile ?? EMPTY_SETTINGS);
    },
  };
}
