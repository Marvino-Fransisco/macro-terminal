import type { ArticleResponse } from "./article.response";

export type NewsResponse = {
  readonly articles: readonly ArticleResponse[];
  readonly unavailableSources: readonly string[];
};
