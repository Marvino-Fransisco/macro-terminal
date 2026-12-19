import { varchar, uuid, snakeCase } from "drizzle-orm/pg-core";
import { entity } from "@/platform/persistence/configurations/entity.schema";
import { usersTable } from "@/modules/user/infrastructure/postgresql/users/configurations/user.schema";
import { authProviderEnum } from "../../enumerations/auth-provider.enum";
import { unique } from "drizzle-orm/pg-core";

export const userIdentitiesTable = snakeCase.table(
  "user_identities",
  {
    userId: uuid().notNull().references(() => usersTable.id),
    provider: authProviderEnum().notNull(),
    providerUserId: varchar({ length: 255 }).notNull(),
    ...entity,
  },
  (table) => [
    unique().on(table.userId, table.provider),
  ]
);

export type SelectUserIdentitiesTable = typeof userIdentitiesTable.$inferSelect;
