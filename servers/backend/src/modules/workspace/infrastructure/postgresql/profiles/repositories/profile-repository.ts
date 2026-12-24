import { eq } from "drizzle-orm";
import type { Database } from "@/platform/persistence/postgres/postgres.connection";
import { getConnection } from "@/platform/persistence/drizzle-unit-of-work";
import type { ProfileRepository } from "../../../../domain/profiles/profile-repository";
import { profilesTable } from "../configurations/profile.schema";

export function createProfileRepository(db: Database): ProfileRepository {
  return {
    async getByOwnerIdAsync(ownerId) {
      const [profile] = await getConnection(db)
        .select()
        .from(profilesTable)
        .where(eq(profilesTable.ownerId, ownerId));

      return profile;
    },

    async addAsync(profile) {
      await getConnection(db).insert(profilesTable).values(profile);
    },

    async saveAsync(profile) {
      await getConnection(db)
        .update(profilesTable)
        .set(profile)
        .where(eq(profilesTable.id, profile.id));
    },
  };
}
