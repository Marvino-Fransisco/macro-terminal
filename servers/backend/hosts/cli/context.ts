import type { MacroData } from "@/modules/macro/api/public/macro-data";
import type { MacroJobs } from "@/modules/macro/api/public/macro-jobs";
import type { Database } from "@/platform/persistence/supabase/supabase.connection";
import type { createProviders } from "../providers";

export type CliProviders = ReturnType<typeof createProviders>;

export type CliContext = CliProviders & {
  readonly db: Database;
  readonly macro: MacroData & MacroJobs;
};

export function requireFred(fred: CliProviders["fred"]) {
  if (!fred) {
    throw new Error("FRED_API_KEY is required");
  }
  return fred;
}
