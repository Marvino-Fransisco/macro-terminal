import { sql } from "drizzle-orm";
import type { Database } from "@/platform/persistence/postgres/postgres.connection";
import { featureJobsTable } from "../../configurations/feature-job.schema";

export const requestFeaturesAsync = async (
  connection: Pick<Database, "insert">,
  countryId: string,
  now: Date,
): Promise<void> => {
  await connection
    .insert(featureJobsTable)
    .values({ countryId, requestedAt: now })
    .onConflictDoUpdate({
      target: featureJobsTable.countryId,
      set: {
        requestedAt: sql`greatest(${featureJobsTable.requestedAt} + interval '1 millisecond', ${now.toISOString()}::timestamptz)`,
      },
    });
};
