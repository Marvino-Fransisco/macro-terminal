import { and, asc, desc, eq, inArray, lte } from "drizzle-orm";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import { createCountryIso3 } from "@/shared-kernel/domain/value-objects/country-iso3";
import type { Database } from "@/platform/persistence/supabase/supabase.connection";
import { getConnection } from "@/platform/persistence/drizzle-unit-of-work";
import type { PanelPointsCriteria } from "../../../../application/common/dtos/query/panel-points.criteria";
import type { PanelPointModel } from "../../../../application/common/dtos/result/panel-point.model";
import { createIndicatorCode } from "../../../../domain/indicators/value-objects/indicator-code";
import { LATEST } from "../../constants/aliases";
import { countriesTable } from "../../countries/configurations/country.schema";
import { indicatorsTable } from "../../indicators/configurations/indicator.schema";
import { observationsTable } from "../../observations/configurations/observation.schema";
import { seriesTable } from "../configurations/series.schema";

export function createPanelPointsQuery(
  db: Database,
): Query<PanelPointsCriteria, PanelPointModel[]> {
  return {
    async executeAsync({ codes, asOf, countryIso3 }) {
      const latest = getConnection(db)
        .select({ periodDate: observationsTable.periodDate, value: observationsTable.value })
        .from(observationsTable)
        .where(
          and(
            eq(observationsTable.seriesId, seriesTable.id),
            lte(observationsTable.periodDate, asOf),
          ),
        )
        .orderBy(desc(observationsTable.periodDate), desc(observationsTable.realtimeStart))
        .limit(1)
        .as(LATEST);

      return getConnection(db)
        .selectDistinctOn([countriesTable.iso3, indicatorsTable.code], {
          countryIso3: countriesTable.iso3,
          code: indicatorsTable.code,
          periodDate: latest.periodDate,
          value: latest.value,
        })
        .from(seriesTable)
        .innerJoin(indicatorsTable, eq(indicatorsTable.id, seriesTable.indicatorId))
        .innerJoin(countriesTable, eq(countriesTable.id, seriesTable.countryId))
        .innerJoinLateral(latest, eq(seriesTable.isActive, true))
        .where(
          and(
            inArray(indicatorsTable.code, codes.map(createIndicatorCode)),
            countryIso3 ? eq(countriesTable.iso3, createCountryIso3(countryIso3)) : undefined,
          ),
        )
        .orderBy(
          asc(countriesTable.iso3),
          asc(indicatorsTable.code),
          asc(seriesTable.priority),
          desc(latest.periodDate),
        );
    },
  };
}
