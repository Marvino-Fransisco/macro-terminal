import { and, asc, desc, eq, inArray } from "drizzle-orm";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import type { Database } from "@/platform/persistence/supabase/supabase.connection";
import { getConnection } from "@/platform/persistence/drizzle-unit-of-work";
import type { LatestPointsCriteria } from "../../../../application/common/dtos/query/latest-points.criteria";
import type { LatestPointModel } from "../../../../application/common/dtos/result/latest-point.model";
import { createFeatureCode } from "../../../../domain/feature-observations/value-objects/feature-code";
import { isDerivedFeature } from "../../../../domain/feature-observations/value-objects/country-features";
import { createIndicatorCode } from "../../../../domain/indicators/value-objects/indicator-code";
import { featureObservationsTable } from "../../feature-observations/configurations/feature-observation.schema";
import { indicatorsTable } from "../../indicators/configurations/indicator.schema";
import { observationsTable } from "../../observations/configurations/observation.schema";
import { seriesTable } from "../configurations/series.schema";

export function createLatestPointsQuery(
  db: Database,
): Query<LatestPointsCriteria, LatestPointModel[]> {
  return {
    async executeAsync({ countryId, codes }) {
      const featureCodes = codes.filter(isDerivedFeature).map(createFeatureCode);

      const indicatorCodes = codes
        .filter((code) => !isDerivedFeature(code))
        .map(createIndicatorCode);

      const features = await getConnection(db)
        .selectDistinctOn([featureObservationsTable.featureCode], {
          code: featureObservationsTable.featureCode,
          periodDate: featureObservationsTable.periodDate,
          value: featureObservationsTable.value,
        })
        .from(featureObservationsTable)
        .where(
          and(
            eq(featureObservationsTable.countryId, countryId),
            inArray(featureObservationsTable.featureCode, featureCodes),
          ),
        )
        .orderBy(
          asc(featureObservationsTable.featureCode),
          desc(featureObservationsTable.periodDate),
        );

      const observations = await getConnection(db)
        .selectDistinctOn([indicatorsTable.code], {
          code: indicatorsTable.code,
          periodDate: observationsTable.periodDate,
          value: observationsTable.value,
        })
        .from(observationsTable)
        .innerJoin(seriesTable, eq(seriesTable.id, observationsTable.seriesId))
        .innerJoin(indicatorsTable, eq(indicatorsTable.id, seriesTable.indicatorId))
        .where(
          and(
            eq(seriesTable.countryId, countryId),
            eq(seriesTable.isActive, true),
            inArray(indicatorsTable.code, indicatorCodes),
          ),
        )
        .orderBy(
          asc(indicatorsTable.code),
          asc(seriesTable.priority),
          asc(seriesTable.id),
          desc(observationsTable.periodDate),
          desc(observationsTable.realtimeStart),
        );

      return [...features, ...observations];
    },
  };
}
