import { Database } from "@/platform/persistence/supabase/supabase.connection";
import { usersTable } from "../configurations/user.schema";
import { UserRepository } from "../../../../domain/users/user-repository";
import { eq } from "drizzle-orm";
import { toUserEntity } from "../mappers/user.mapper";
import { FailedToCreateUserError } from "../errors/user-persistence.error";
import { getConnection } from "@/platform/persistence/drizzle-unit-of-work";

export function createUserRepository(
  db: Database
): UserRepository {
  const connection = () => getConnection(db);

  return {
    async findByUsername(username) {
      const [user] = await connection()
        .select()
        .from(usersTable)
        .where(eq(usersTable.username, username));

      if (!user) {
        return undefined;
      }

      return toUserEntity(user);
    },

    async findByEmail(email) {
      const [user] = await connection()
        .select()
        .from(usersTable)
        .where(eq(usersTable.email, email));

      if (!user) {
        return undefined;
      }

      return toUserEntity(user);
    },

    async create(newUser) {
      const [user] = await connection()
        .insert(usersTable)
        .values(newUser)
        .returning();

      if (!user) {
        throw new FailedToCreateUserError();
      }

      return toUserEntity(user);
    }
  }
}
