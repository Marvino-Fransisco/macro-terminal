import z from "zod";

export const blsSeriesResponseSchema = z.object({
  status: z.string(),
  message: z.array(z.string()).default([]),
  Results: z
    .object({
      series: z
        .array(
          z.object({
            seriesID: z.string(),
            data: z.array(z.object({ year: z.string(), period: z.string(), value: z.string() })),
          }),
        )
        .default([]),
    })
    .optional(),
});
