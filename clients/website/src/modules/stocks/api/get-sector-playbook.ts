import { apiRequest } from "@/modules/backend";
import type { SectorPlaybook } from "./types";

export const getSectorPlaybook = () => apiRequest<SectorPlaybook>("/macro/sector-playbook");
