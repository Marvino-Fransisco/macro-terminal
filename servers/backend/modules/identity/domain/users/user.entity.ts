import type { BaseEntity } from "@/shared-kernel/domain/entities/base-entity";
import type { Currency } from "@/shared-kernel/domain/value-objects/currency";
import type { Locale } from "@/shared-kernel/domain/value-objects/locale";
import type { TimeZone } from "@/shared-kernel/domain/value-objects/time-zone";
import type { DisplayName } from "./value-objects/display-name";
import type { Email } from "./value-objects/email";
import type { Username } from "./value-objects/username";

export type User = BaseEntity & {
  readonly username: Username;
  readonly email: Email;
  readonly displayName: DisplayName;
  readonly locale: Locale;
  readonly timeZone: TimeZone;
  readonly defaultCurrency: Currency;
};

export type UserInput = Omit<User, keyof BaseEntity>;

export function createUser(id: string, input: UserInput, now: Date): User {
  return { ...input, id, createdAt: now, updatedAt: now, deletedAt: null };
}
