import { databaseSchema } from "./database.options";
import dotenv from "dotenv";
import z from "zod";

dotenv.config({ quiet: true });

const MAX_PORT = 65_535;
const DEFAULT_PORT = 3000;

const envSchema = z
  .object({
    FRED_API_URL: z.url({ error: "FRED_API_URL must be a valid URL" }),
    WORLD_BANK_API_URL: z.url({ error: "WORLD_BANK_API_URL must be a valid URL" }),
    BLS_API_URL: z
      .url({ error: "BLS_API_URL must be a valid URL" })
      .default("https://api.bls.gov/publicAPI/v2"),
    BIS_API_URL: z
      .url({ error: "BIS_API_URL must be a valid URL" })
      .default("https://stats.bis.org/api/v2"),
    TREASURY_API_URL: z
      .url({ error: "TREASURY_API_URL must be a valid URL" })
      .default("https://home.treasury.gov/resource-center/data-chart-center/interest-rates"),
    TREASURY_DIRECT_URL: z
      .url({ error: "TREASURY_DIRECT_URL must be a valid URL" })
      .default("https://www.treasurydirect.gov"),
    CFTC_API_URL: z
      .url({ error: "CFTC_API_URL must be a valid URL" })
      .default("https://publicreporting.cftc.gov"),
    FEDERAL_RESERVE_URL: z
      .url({ error: "FEDERAL_RESERVE_URL must be a valid URL" })
      .default("https://www.federalreserve.gov"),
    KEN_FRENCH_URL: z
      .url({ error: "KEN_FRENCH_URL must be a valid URL" })
      .default("https://mba.tuck.dartmouth.edu/pages/faculty/ken.french/ftp"),
    SEC_DATA_URL: z
      .url({ error: "SEC_DATA_URL must be a valid URL" })
      .default("https://data.sec.gov"),
    SEC_ARCHIVE_URL: z
      .url({ error: "SEC_ARCHIVE_URL must be a valid URL" })
      .default("https://www.sec.gov"),
    SEC_USER_AGENT: z.string().optional(),
    TIINGO_URL: z
      .url({ error: "TIINGO_URL must be a valid URL" })
      .default("https://api.tiingo.com"),
    TIINGO_API_KEY: z.string().optional(),
    SUPABASE_URL: z.url({ error: "SUPABASE_URL must be a valid URL" }).optional(),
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
  })
  .and(databaseSchema);

export type Env = z.infer<typeof envSchema>;

export const ENV: Env = envSchema.parse(process.env);
