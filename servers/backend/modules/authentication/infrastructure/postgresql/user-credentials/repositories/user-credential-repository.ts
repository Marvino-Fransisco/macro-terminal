import { Database } from "@/platform/persistence/supabase/supabase.connection";
import { userCredentialsTable } from "../configurations/user-credential.schema";
import { UserCredentialRepository } from "../../../../domain/user-credentials/user-credential-repository";
import { FailedToCreateUserCredentialError } from "../errors/user-credential-persistence.error";
import { toUserCredentialEntity } from "../mappers/user-credential.mapper";
import { getConnection } from "@/platform/persistence/drizzle-unit-of-work";

export function createUserCredentialRepository(
  db: Database
): UserCredentialRepository {
  const connection = () => getConnection(db);

  return {
    async createCredential(newUserCredential) {
      const [userCredential] = await connection()
        .insert(userCredentialsTable)
        .values(newUserCredential)
        .returning();

      if (!userCredential) {
        throw new FailedToCreateUserCredentialError();
      }

      return toUserCredentialEntity(userCredential);
    },
  }
}
