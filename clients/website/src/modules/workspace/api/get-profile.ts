import { apiRequest } from "@/modules/backend";
import type { Profile } from "./types";

export const getProfile = () => apiRequest<Profile>("/workspace/profile");
