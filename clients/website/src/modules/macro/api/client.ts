import "server-only";
import { apiRequest } from "@/modules/backend";

export const request = <T>(path: string, init?: RequestInit) => apiRequest<T>(`/macro/terminal/USA${path}`, init);
