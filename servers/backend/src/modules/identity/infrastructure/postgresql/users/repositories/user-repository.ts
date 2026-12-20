import { eq } from "drizzle-orm";
import { getConnection } from "@/platform/persistence/drizzle-unit-of-work";
import type { Database } from "@/platform/persistence/supabase/supabase.connection";
import type { UserRepository } from "../../../../domain/users/user-repository";
import { usersTable } from "../configurations/user.schema";
import { toUserEntity } from "../mappers/user.mapper";

export function createUserRepository(db: Database): UserRepository {
  return {
    async getByUsernameAsync(username) {
      const [user] = await getConnection(db)
        .select()
        .from(usersTable)
        .where(eq(usersTable.username, username));

      return user && toUserEntity(user);
    },

    async getByEmailAsync(email) {
      const [user] = await getConnection(db)
        .select()
        .from(usersTable)
        .where(eq(usersTable.email, email));

      return user && toUserEntity(user);
    },

    async addAsync(user) {
      await getConnection(db).insert(usersTable).values(user);
    },
  };
}
