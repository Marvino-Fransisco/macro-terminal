import z from "zod";

export const fredFirstReleasesResponseSchema = z.object({
  count: z.number().int().nonnegative(),
  observations: z.array(z.object({ date: z.string(), realtime_start: z.string() })),
});

export type FredFirstReleasesResponse = z.infer<typeof fredFirstReleasesResponseSchema>;
