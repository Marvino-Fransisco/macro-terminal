import { CURRENCY_LENGTH } from "@/shared-kernel/domain/constants/currency";
import { MAX_LOCALE_LENGTH } from "@/shared-kernel/domain/constants/locale";
import { MAX_TIME_ZONE_LENGTH } from "@/shared-kernel/domain/constants/time-zone";
import { MAX_DISPLAY_NAME_LENGTH } from "../../../../domain/users/constants/display-name";
import { MAX_EMAIL_LENGTH } from "../../../../domain/users/constants/email";
import { MAX_USERNAME_LENGTH } from "../../../../domain/users/constants/username";
import { char, varchar } from "drizzle-orm/pg-core";
import { entity } from "@/platform/persistence/configurations/entity.schema";
import { identitySchema } from "../../configurations/identity.schema";

export const usersTable = identitySchema.table("users", {
  username: varchar({ length: MAX_USERNAME_LENGTH }).unique().notNull(),
  email: varchar({ length: MAX_EMAIL_LENGTH }).unique().notNull(),
  displayName: varchar({ length: MAX_DISPLAY_NAME_LENGTH }).notNull(),
  locale: varchar({ length: MAX_LOCALE_LENGTH }).notNull(),
  timeZone: varchar({ length: MAX_TIME_ZONE_LENGTH }).notNull(),
  defaultCurrency: char({ length: CURRENCY_LENGTH }).notNull(),
  ...entity,
});

export type SelectUsersTable = typeof usersTable.$inferSelect;
