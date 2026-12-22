import { apiRequest } from "@/modules/backend";
import type { ReleaseReactions } from "./types";

export const getReleaseReactions = () => apiRequest<ReleaseReactions>("/macro/release-reactions");
