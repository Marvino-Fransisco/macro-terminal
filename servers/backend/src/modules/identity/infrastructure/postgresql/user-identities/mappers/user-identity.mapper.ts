import { type SelectUserIdentitiesTable } from "../configurations/user-identity.schema";
import { type UserIdentity } from "../../../../domain/user-identities/user-identity.entity";

export function toUserIdentity(row: SelectUserIdentitiesTable): UserIdentity {
  return {
    id: row.id,
    userId: row.userId,
    provider: row.provider,
    providerUserId: row.providerUserId,
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
    deletedAt: row.deletedAt,
  };
}
