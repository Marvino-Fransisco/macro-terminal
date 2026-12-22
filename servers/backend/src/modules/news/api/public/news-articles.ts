import type { NewsResponse } from "../../application/common/dtos/response/news.response";

export interface NewsArticles {
  listArticlesAsync(signal?: AbortSignal): Promise<NewsResponse>;
}
