import { and, asc, desc, eq, gte, inArray } from "drizzle-orm";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import { createCountryIso3 } from "@/shared-kernel/domain/value-objects/country-iso3";
import type { Database } from "@/platform/persistence/supabase/supabase.connection";
import { getConnection } from "@/platform/persistence/drizzle-unit-of-work";
import type { MetricHistoriesCriteria } from "../../../../application/common/dtos/query/metric-histories.criteria";
import type { LatestPointModel } from "../../../../application/common/dtos/result/latest-point.model";
import { isDerivedFeature } from "../../../../domain/feature-observations/value-objects/country-features";
import { createFeatureCode } from "../../../../domain/feature-observations/value-objects/feature-code";
import { createIndicatorCode } from "../../../../domain/indicators/value-objects/indicator-code";
import { countriesTable } from "../../countries/configurations/country.schema";
import { featureObservationsTable } from "../../feature-observations/configurations/feature-observation.schema";
import { indicatorsTable } from "../../indicators/configurations/indicator.schema";
import { observationsTable } from "../../observations/configurations/observation.schema";
import { seriesTable } from "../configurations/series.schema";

export function createMetricHistoriesQuery(
  db: Database,
): Query<MetricHistoriesCriteria, LatestPointModel[]> {
  return {
    async executeAsync({ countryIso3, codes, from }) {
      const isCountry = eq(countriesTable.iso3, createCountryIso3(countryIso3));

      const features = await getConnection(db)
        .select({
          code: featureObservationsTable.featureCode,
          periodDate: featureObservationsTable.periodDate,
          value: featureObservationsTable.value,
        })
        .from(featureObservationsTable)
        .innerJoin(countriesTable, eq(countriesTable.id, featureObservationsTable.countryId))
        .where(
          and(
            isCountry,
            inArray(
              featureObservationsTable.featureCode,
              codes.filter(isDerivedFeature).map(createFeatureCode),
            ),
            gte(featureObservationsTable.periodDate, from),
          ),
        )
        .orderBy(
          asc(featureObservationsTable.featureCode),
          asc(featureObservationsTable.periodDate),
        );

      const observations = await getConnection(db)
        .selectDistinctOn([indicatorsTable.code, observationsTable.periodDate], {
          code: indicatorsTable.code,
          periodDate: observationsTable.periodDate,
          value: observationsTable.value,
        })
        .from(observationsTable)
        .innerJoin(seriesTable, eq(seriesTable.id, observationsTable.seriesId))
        .innerJoin(indicatorsTable, eq(indicatorsTable.id, seriesTable.indicatorId))
        .innerJoin(countriesTable, eq(countriesTable.id, seriesTable.countryId))
        .where(
          and(
            isCountry,
            eq(seriesTable.isActive, true),
            inArray(
              indicatorsTable.code,
              codes.filter((code) => !isDerivedFeature(code)).map(createIndicatorCode),
            ),
            gte(observationsTable.periodDate, from),
          ),
        )
        .orderBy(
          asc(indicatorsTable.code),
          asc(observationsTable.periodDate),
          asc(seriesTable.priority),
          desc(observationsTable.realtimeStart),
        );

      return [...features, ...observations];
    },
  };
}
