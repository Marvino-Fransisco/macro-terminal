import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import type { Frequency } from "../../shared/enumerations/frequency";
import type { Category } from "../enumerations/category";
import { IndicatorError } from "../errors/indicator.error";
import { US_CATALOG_GROUPS } from "./us-catalog-groups";

export const US_CATALOG = (
  Object.entries(US_CATALOG_GROUPS) as [Category, Partial<Record<Frequency, string>>][]
).flatMap(([category, groups]) =>
  (Object.entries(groups) as [Frequency, string][]).flatMap(([frequency, entries]) =>
    entries.split(" ").map((entry) => {
      const [code, fredId] = entry.split(":");

      if (!code || !fredId) {
        throw new ErrorException(IndicatorError.invalidCatalogEntry);
      }

      return { code, fredId, category, frequency };
    }),
  ),
);
