import z from "zod";

export const bisDataResponseSchema = z.object({
  data: z.object({
    dataSets: z.array(
      z.object({
        series: z.record(
          z.string(),
          z.object({
            observations: z.record(
              z.string(),
              z.array(z.union([z.string(), z.number(), z.null()])),
            ),
          }),
        ),
      }),
    ),
    structure: z.object({
      dimensions: z.object({
        observation: z.array(
          z.object({ id: z.string(), values: z.array(z.object({ id: z.string() })) }),
        ),
      }),
    }),
  }),
});

export type BisDataResponse = z.infer<typeof bisDataResponseSchema>;
