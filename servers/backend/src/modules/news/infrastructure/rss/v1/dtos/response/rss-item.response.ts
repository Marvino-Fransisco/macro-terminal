import z from "zod";

export const rssItemResponseSchema = z.object({
  title: z.string().catch(""),
  link: z.string().catch(""),
  description: z.string().catch(""),
  pubDate: z.string().catch(""),
  "dc:date": z.string().catch(""),
});

export type RssItemResponse = z.infer<typeof rssItemResponseSchema>;
