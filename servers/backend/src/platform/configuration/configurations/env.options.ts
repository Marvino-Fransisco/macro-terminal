import dotenv from "dotenv";
import z from "zod";

dotenv.config({ quiet: true });

const MAX_PORT = 65_535;
const DEFAULT_PORT = 3000;

const envSchema = z.object({
  DATABASE_URL: z
    .string({ error: "DATABASE_URL is required" })
    .min(1, "DATABASE_URL cannot be empty"),
  FRED_API_URL: z.url({ error: "FRED_API_URL must be a valid URL" }),
  WORLD_BANK_API_URL: z.url({ error: "WORLD_BANK_API_URL must be a valid URL" }),
  BLS_API_URL: z
    .url({ error: "BLS_API_URL must be a valid URL" })
    .default("https://api.bls.gov/publicAPI/v2"),
  LOCAL_ACCESS: z.stringbool().default(false),
  FRED_API_KEY: z.string().optional(),
  BLS_API_KEY: z.string().optional(),
  BEA_USER_ID: z.string().optional(),
  CENSUS_API_KEY: z.string().optional(),
  EIA_API_KEY: z.string().optional(),
  PORT: z.coerce.number().int().min(1).max(MAX_PORT).default(DEFAULT_PORT),
  API_PREFIX: z
    .string()
    .regex(/^(\/[\w-]+)+$/, "API_PREFIX must start with / and contain no trailing slash")
    .default("/api/v1"),
});

export type Env = z.infer<typeof envSchema>;

export const ENV: Env = envSchema.parse(process.env);
