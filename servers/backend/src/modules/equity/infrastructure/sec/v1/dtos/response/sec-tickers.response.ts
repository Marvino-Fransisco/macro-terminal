import z from "zod";

export const secTickersResponseSchema = z.record(
  z.string(),
  z.object({ cik_str: z.coerce.number(), ticker: z.string() }),
);

export type SecTickersResponse = z.infer<typeof secTickersResponseSchema>;
