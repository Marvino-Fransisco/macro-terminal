import { apiRequest } from "@/modules/backend";
import type { News } from "./types";

export const getNews = () => apiRequest<News>("/news");
