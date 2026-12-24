import { getConnection } from "@/platform/persistence/drizzle-unit-of-work";
import type { Database } from "@/platform/persistence/postgres/postgres.connection";
import type { UserCredentialRepository } from "../../../../domain/user-credentials/user-credential-repository";
import { userCredentialsTable } from "../configurations/user-credential.schema";

export function createUserCredentialRepository(db: Database): UserCredentialRepository {
  return {
    async addAsync(credential) {
      await getConnection(db).insert(userCredentialsTable).values(credential);
    },
  };
}
