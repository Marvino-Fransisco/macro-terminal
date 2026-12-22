import type { Article } from "../api/types";

export const MY_TOPICS = "My topics";

const has = (article: Article, keywords: string[]) => {
  const text = `${article.title} ${article.summary}`.toLowerCase();

  return keywords.some((keyword) => text.includes(keyword.toLowerCase()));
};

type Preferences = { hiddenSources: string[]; followedKeywords: string[]; mutedKeywords: string[] };

export function filterArticles(articles: Article[], preferences: Preferences, region: string, all: string): Article[] {
  return articles
    .filter(({ source }) => !preferences.hiddenSources.includes(source))
    .filter((article) => !has(article, preferences.mutedKeywords))
    .filter((article) => {
      if (region === MY_TOPICS) {
        return has(article, preferences.followedKeywords);
      }

      return region === all || article.region === region;
    });
}
