import { createName } from "@/shared-kernel/domain/value-objects/name";
import type { IndicatorInput } from "../indicator.entity";
import { createIndicatorCode } from "../value-objects/indicator-code";
import { BLS_CATALOG } from "./bls-catalog";
import { US_CATALOG } from "./us-catalog";
import { WORLD_BANK_CATALOG } from "./world-bank-catalog";

export const INDICATORS: readonly IndicatorInput[] = [
  ...[...US_CATALOG, ...BLS_CATALOG.filter(({ code }) => !US_CATALOG.some((entry) => entry.code === code))].map(
    (entry): IndicatorInput => ({
      code: createIndicatorCode(entry.code),
      name: createName(entry.code.replaceAll("_", " ")),
      category: entry.category,
      frequency: entry.frequency,
      unit: "provider-defined",
      seasonalAdjustment: "unknown",
      description: "See selected series methodology and units",
    }),
  ),
  ...WORLD_BANK_CATALOG.filter(([code]) => !US_CATALOG.some((entry) => entry.code === code)).map(
    ([code, , category, unit]): IndicatorInput => ({
      code: createIndicatorCode(code),
      name: createName(code.replaceAll("_", " ")),
      category,
      frequency: "annual",
      unit,
      seasonalAdjustment: "nsa",
      description: "World Bank annual indicator; see series methodology",
    }),
  ),
];
