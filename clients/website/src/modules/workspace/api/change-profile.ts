import "server-only";
import { apiSend } from "@/modules/backend";
import { getProfile } from "./get-profile";
import type { Profile } from "./types";

export async function changeProfile(change: (profile: Profile) => Profile): Promise<Profile> {
  return apiSend<Profile>("/workspace/profile", "PUT", change(await getProfile()));
}
