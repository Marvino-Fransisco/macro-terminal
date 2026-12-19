import { ErrorException } from "@/shared-kernel/domain/errors/error-exception";
import { IndicatorError } from "../errors/indicator.error";
import { US_CATALOG_GROUPS } from "./us-catalog-groups";

export const US_CATALOG = US_CATALOG_GROUPS.flatMap(
  ([category, frequency, entries]) =>
    entries.split(" ").map((entry) => {
      const [code, fredId] = entry.split(":");
      if (!code || !fredId) {throw new ErrorException(IndicatorError.invalidCatalogEntry);}
      return { code, fredId, category, frequency };
    }),
);
