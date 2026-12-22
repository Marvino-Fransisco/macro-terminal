import { Elysia } from "elysia";
import { hasPermission, type AccessPlugin } from "@/platform/http/access";
import { apiResponses } from "@/platform/http/api-responses";
import { NewsPermissions } from "../../../application/common/permissions/news-permissions";
import type { NewsArticles } from "../../public/news-articles";

export function createNewsController(news: NewsArticles, access: AccessPlugin) {
  return new Elysia({ prefix: "/news" })
    .use(access)
    .get("", async ({ request }) => apiResponses.of(await news.listArticlesAsync(request.signal)), {
      access: hasPermission(NewsPermissions.read),
    });
}
