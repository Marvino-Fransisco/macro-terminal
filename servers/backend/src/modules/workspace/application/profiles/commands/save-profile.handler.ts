import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import type { ProfileRepository } from "../../../domain/profiles/profile-repository";
import { changeProfile, createProfile } from "../../../domain/profiles/profile.entity";
import type { SaveProfileRequest } from "../dtos/request/save-profile.request";
import type { ProfileResponse } from "../dtos/response/profile.response";
import { toProfileResponse } from "../mappers/profile.mapper";

export function createSaveProfileHandler(profiles: ProfileRepository, clock: Clock) {
  return {
    async handleAsync(
      { ownerId, ...settings }: SaveProfileRequest,
      signal?: AbortSignal,
    ): Promise<ProfileResponse> {
      const now = clock.now();
      const existing = await profiles.getByOwnerIdAsync(ownerId, signal);

      const profile = changeProfile(
        existing ?? createProfile(crypto.randomUUID(), ownerId, now),
        settings,
        now,
      );

      await (existing ? profiles.saveAsync(profile, signal) : profiles.addAsync(profile, signal));

      return toProfileResponse(profile);
    },
  };
}
