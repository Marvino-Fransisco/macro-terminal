import z from "zod";

export const secFilingIndexResponseSchema = z.object({
  directory: z.object({ item: z.array(z.object({ name: z.string() })) }),
});

export type SecFilingIndexResponse = z.infer<typeof secFilingIndexResponseSchema>;
