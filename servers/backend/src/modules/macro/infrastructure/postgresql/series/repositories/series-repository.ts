import { INSERT_BATCH_SIZE } from "../../constants/batch-size";
import { LOCK_FOR_UPDATE } from "../../constants/row-lock";
import { and, asc, eq, inArray, lte } from "drizzle-orm";
import type { Database } from "@/platform/persistence/postgres/postgres.connection";
import { getConnection } from "@/platform/persistence/drizzle-unit-of-work";
import type { SeriesRepository } from "../../../../domain/series/series-repository";
import { seriesTable } from "../configurations/series.schema";

export function createSeriesRepository(db: Database): SeriesRepository {
  return {
    async getByIdAsync(id) {
      const [series] = await getConnection(db)
        .select()
        .from(seriesTable)
        .where(eq(seriesTable.id, id));

      return series;
    },

    async getDueAsync(now, leaseUntil, limit, provider) {
      return getConnection(db).transaction(async (tx) => {
        const due = await tx
          .select()
          .from(seriesTable)
          .where(
            and(
              eq(seriesTable.isActive, true),
              lte(seriesTable.nextPollAt, now),
              provider ? eq(seriesTable.provider, provider) : undefined,
            ),
          )
          .orderBy(asc(seriesTable.nextPollAt))
          .limit(limit)
          .for(LOCK_FOR_UPDATE, { skipLocked: true });

        if (due.length === 0) {
          return [];
        }

        await tx
          .update(seriesTable)
          .set({ nextPollAt: leaseUntil, updatedAt: now })
          .where(
            inArray(
              seriesTable.id,
              due.map((series) => series.id),
            ),
          );

        return due;
      });
    },

    async getActiveByCountryAsync(countryId) {
      return getConnection(db)
        .select()
        .from(seriesTable)
        .where(and(eq(seriesTable.countryId, countryId), eq(seriesTable.isActive, true)))
        .orderBy(asc(seriesTable.id))
        .for(LOCK_FOR_UPDATE);
    },

    async getByReleasesAsync(provider, releaseIds) {
      return getConnection(db)
        .select()
        .from(seriesTable)
        .where(
          and(
            eq(seriesTable.provider, provider),
            inArray(seriesTable.providerReleaseId, [...releaseIds]),
          ),
        )
        .orderBy(asc(seriesTable.id))
        .for(LOCK_FOR_UPDATE);
    },

    async saveAsync(series) {
      await getConnection(db).transaction(async (tx) => {
        for (const item of series) {
          await tx.update(seriesTable).set(item).where(eq(seriesTable.id, item.id));
        }
      });
    },

    async addAsync(series) {
      await getConnection(db).transaction(async (tx) => {
        for (let start = 0; start < series.length; start += INSERT_BATCH_SIZE) {
          await tx
            .insert(seriesTable)
            .values(series.slice(start, start + INSERT_BATCH_SIZE))
            .onConflictDoNothing();
        }
      });
    },
  };
}
