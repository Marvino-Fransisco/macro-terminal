import z from "zod";

export const tiingoPricesResponseSchema = z.array(
  z.object({
    date: z.string(),
    close: z.number(),
    adjClose: z.number(),
    splitFactor: z.number().default(1),
  }),
);

export type TiingoPricesResponse = z.infer<typeof tiingoPricesResponseSchema>;
