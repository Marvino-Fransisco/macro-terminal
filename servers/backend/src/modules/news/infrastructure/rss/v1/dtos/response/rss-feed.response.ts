import z from "zod";
import { rssItemResponseSchema } from "./rss-item.response";

export const rssFeedResponseSchema = z.union([
  z
    .object({
      rss: z.object({
        channel: z.object({ item: rssItemResponseSchema.array().default([]) }),
      }),
    })
    .transform(({ rss }) => rss.channel.item),
  z
    .object({ "rdf:RDF": z.object({ item: rssItemResponseSchema.array().default([]) }) })
    .transform((feed) => feed["rdf:RDF"].item),
]);

export type RssFeedResponse = z.infer<typeof rssFeedResponseSchema>;
