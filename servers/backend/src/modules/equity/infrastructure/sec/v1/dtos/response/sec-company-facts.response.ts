import z from "zod";

export const secCompanyFactsResponseSchema = z.object({
  facts: z.record(z.string(), z.record(z.string(), z.unknown())),
});

export type SecCompanyFactsResponse = z.infer<typeof secCompanyFactsResponseSchema>;
