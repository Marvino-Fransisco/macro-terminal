import { type SelectUsersTable } from "../configurations/user.schema";
import { createCurrency } from "@/shared-kernel/domain/value-objects/currency";
import { createLocale } from "@/shared-kernel/domain/value-objects/locale";
import { createTimeZone } from "@/shared-kernel/domain/value-objects/time-zone";
import { createDisplayName } from "../../../../domain/users/value-objects/display-name";
import { createEmail } from "../../../../domain/users/value-objects/email";
import { createUsername } from "../../../../domain/users/value-objects/username";
import { type User } from "../../../../domain/users/user.entity";

export function toUserEntity(row: SelectUsersTable): User {
  return {
    id: row.id,
    username: createUsername(row.username),
    email: createEmail(row.email),
    displayName: createDisplayName(row.displayName),
    locale: createLocale(row.locale),
    timeZone: createTimeZone(row.timeZone),
    defaultCurrency: createCurrency(row.defaultCurrency),
    createdAt: row.createdAt,
    updatedAt: row.updatedAt,
    deletedAt: row.deletedAt,
  };
}
