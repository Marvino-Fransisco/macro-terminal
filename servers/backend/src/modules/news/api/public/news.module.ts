import type { createListArticlesHandler } from "../../application/common/queries/list-articles.handler";
import type { NewsArticles } from "./news-articles";

export function createNewsModule(
  listArticles: ReturnType<typeof createListArticlesHandler>,
): NewsArticles {
  return { listArticlesAsync: (signal) => listArticles.handleAsync(signal) };
}
