import { PROVIDER_USER_ID_COLUMN_SIZE } from "../../../../domain/user-identities/constants/provider-user-id";
import { varchar, uuid } from "drizzle-orm/pg-core";
import { entity } from "@/platform/persistence/configurations/entity.schema";
import { usersTable } from "../../users/configurations/user.schema";
import { authProviderEnum } from "../../enumerations/auth-provider.enum";
import { unique } from "drizzle-orm/pg-core";
import { identitySchema } from "../../configurations/identity.schema";

export const userIdentitiesTable = identitySchema.table(
  "user_identities",
  {
    userId: uuid()
      .notNull()
      .references(() => usersTable.id),
    provider: authProviderEnum().notNull(),
    providerUserId: varchar({ length: PROVIDER_USER_ID_COLUMN_SIZE }).notNull(),
    ...entity,
  },
  (table) => [unique().on(table.userId, table.provider)],
);

export type SelectUserIdentitiesTable = typeof userIdentitiesTable.$inferSelect;
