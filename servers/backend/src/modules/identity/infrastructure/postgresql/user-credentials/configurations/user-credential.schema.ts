import { PASSWORD_HASH_COLUMN_SIZE } from "../../../../domain/user-credentials/constants/password-hash";
import { varchar, uuid } from "drizzle-orm/pg-core";
import { entity } from "@/platform/persistence/configurations/entity.schema";
import { usersTable } from "../../users/configurations/user.schema";
import { identitySchema } from "../../configurations/identity.schema";

export const userCredentialsTable = identitySchema.table("user_credentials", {
  userId: uuid()
    .notNull()
    .references(() => usersTable.id),
  passwordHash: varchar({ length: PASSWORD_HASH_COLUMN_SIZE }).notNull(),
  ...entity,
});

export type SelectUserCredentialsTable = typeof userCredentialsTable.$inferSelect;
