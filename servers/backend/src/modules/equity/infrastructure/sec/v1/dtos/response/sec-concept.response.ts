import z from "zod";

export const secConceptResponseSchema = z.object({
  units: z.record(
    z.string(),
    z.array(
      z.object({
        start: z.string().optional(),
        end: z.string(),
        val: z.number(),
        filed: z.string(),
      }),
    ),
  ),
});

export type SecConceptResponse = z.infer<typeof secConceptResponseSchema>;
