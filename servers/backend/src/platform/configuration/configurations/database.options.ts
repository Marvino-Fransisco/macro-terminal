import z from "zod";

const postgresUrl = z.url({ protocol: /^postgres(ql)?$/ });

export const databaseSchema = z.union([
  z
    .object({ DATABASE_PROVIDER: z.literal("local"), LOCAL_DATABASE_URL: postgresUrl })
    .transform(({ DATABASE_PROVIDER, LOCAL_DATABASE_URL }) => ({
      DATABASE_PROVIDER,
      DATABASE_URL: LOCAL_DATABASE_URL,
    })),
  z.object({
    DATABASE_PROVIDER: z.literal("supabase").default("supabase"),
    DATABASE_URL: postgresUrl,
  }),
]);
