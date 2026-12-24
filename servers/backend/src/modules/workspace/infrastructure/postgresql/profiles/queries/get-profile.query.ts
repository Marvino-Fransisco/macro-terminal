import { eq } from "drizzle-orm";
import type { Database } from "@/platform/persistence/postgres/postgres.connection";
import { getConnection } from "@/platform/persistence/drizzle-unit-of-work";
import type { Query } from "@/shared-kernel/application/contracts/outbound/query";
import type { GetProfileCriteria } from "../../../../application/profiles/dtos/query/get-profile.criteria";
import type { ProfileResult } from "../../../../application/profiles/dtos/result/profile.result";
import { profilesTable } from "../configurations/profile.schema";

export function createGetProfileQuery(
  db: Database,
): Query<GetProfileCriteria, ProfileResult | undefined> {
  return {
    async executeAsync({ ownerId }) {
      const [profile] = await getConnection(db)
        .select({
          watchlist: profilesTable.watchlist,
          pins: profilesTable.pins,
          alerts: profilesTable.alerts,
          hiddenSources: profilesTable.hiddenSources,
          followedKeywords: profilesTable.followedKeywords,
          mutedKeywords: profilesTable.mutedKeywords,
        })
        .from(profilesTable)
        .where(eq(profilesTable.ownerId, ownerId));

      return profile;
    },
  };
}
