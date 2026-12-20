import type { Clock } from "@/shared-kernel/application/contracts/outbound/clock";
import type { MacroData } from "@/modules/macro/api/public/macro-data";
import type { MacroJobs } from "@/modules/macro/api/public/macro-jobs";
import type { MacroCatalog } from "@/modules/macro/api/public/macro-catalog";
import type { createProviders } from "../providers";

export type CliProviders = ReturnType<typeof createProviders> & { readonly clock: Clock };

export type CliContext = CliProviders & {
  readonly macro: MacroData & MacroJobs & MacroCatalog;
};

export function requireFred(fred: CliProviders["fred"]) {
  if (!fred) {
    throw new Error("FRED_API_KEY is required");
  }

  return fred;
}
