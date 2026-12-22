import type { Profile } from "./profile.entity";

export interface ProfileRepository {
  getByOwnerIdAsync(ownerId: string, signal?: AbortSignal): Promise<Profile | undefined>;
  addAsync(profile: Profile, signal?: AbortSignal): Promise<void>;
  saveAsync(profile: Profile, signal?: AbortSignal): Promise<void>;
}
