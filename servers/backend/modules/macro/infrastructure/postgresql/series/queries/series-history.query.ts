import { and, asc, desc, eq, gte, lte } from "drizzle-orm";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import type { Database } from "@/platform/persistence/supabase/supabase.connection";
import { getConnection } from "@/platform/persistence/drizzle-unit-of-work";
import type { HistoryCriteria } from "../../../../application/common/dtos/query/history.criteria";
import type { SeriesHistoryModel } from "../../../../application/common/dtos/result/series-history.model";
import { indicatorsTable } from "../../indicators/configurations/indicator.schema";
import { observationsTable } from "../../observations/configurations/observation.schema";
import { seriesTable } from "../../series/configurations/series.schema";

export function createSeriesHistoryQuery(db: Database): Query<HistoryCriteria, SeriesHistoryModel | undefined> {
  return {
    async executeAsync({ publicOnly, ...query }) {
      const candidates = await getConnection(db)
        .select({ series: seriesTable, indicator: indicatorsTable })
        .from(seriesTable)
        .innerJoin(
          indicatorsTable,
          eq(indicatorsTable.id, seriesTable.indicatorId),
        )
        .where(
          and(
            eq(seriesTable.countryId, query.countryId),
            eq(seriesTable.indicatorId, query.indicatorId),
            eq(seriesTable.isActive, true),
            publicOnly ? eq(seriesTable.redistributable, true) : undefined,
          ),
        )
        .orderBy(asc(seriesTable.priority), asc(seriesTable.id));
      for (const { series, indicator } of candidates) {
        const observations = await getConnection(db)
          .selectDistinctOn([observationsTable.periodDate])
          .from(observationsTable)
          .where(
            and(
              eq(observationsTable.seriesId, series.id),
              query.from
                ? gte(observationsTable.periodDate, query.from)
                : undefined,
              query.to
                ? lte(observationsTable.periodDate, query.to)
                : undefined,
              query.asOf
                ? lte(observationsTable.realtimeStart, query.asOf)
                : undefined,
            ),
          )
          .orderBy(
            observationsTable.periodDate,
            desc(observationsTable.realtimeStart),
          );
        if (observations.length > 0) {
          return { series, indicator, observations };
        }
      }
      return undefined;
    },
  };
}
