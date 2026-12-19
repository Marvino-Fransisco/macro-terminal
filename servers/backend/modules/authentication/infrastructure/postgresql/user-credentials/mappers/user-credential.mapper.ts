import { SelectUserCredentialsTable } from "../configurations/user-credential.schema";
import { UserCredential } from "../../../../domain/user-credentials/user-credential.entity";

export function toUserCredentialEntity(row: SelectUserCredentialsTable): UserCredential {
  return {
    id: row.id,
    userId: row.userId,
    passwordHash: row.passwordHash,
    createdAt: row.createdAt,
    deletedAt: row.deletedAt,
    updatedAt: row.updatedAt,
  };
}
