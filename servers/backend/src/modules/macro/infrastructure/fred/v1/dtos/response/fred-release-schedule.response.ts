import z from "zod";

export const fredReleaseScheduleResponseSchema = z.object({
  count: z.number().int().nonnegative(),
  release_dates: z.array(z.object({ date: z.string() })),
});

export type FredReleaseScheduleResponse = z.infer<typeof fredReleaseScheduleResponseSchema>;
