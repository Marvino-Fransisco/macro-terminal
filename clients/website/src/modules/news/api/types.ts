export type Article = {
  title: string;
  url: string;
  summary: string;
  source: string;
  region: string;
  publishedAt: string;
};
export type News = { articles: Article[]; unavailableSources: string[] };
