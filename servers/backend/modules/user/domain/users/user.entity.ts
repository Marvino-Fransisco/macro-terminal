import { createEmail, Email } from "./value-objects/email";
import { createUsername, Username } from "./value-objects/username";
import { createDisplayName, DisplayName } from "./value-objects/display-name";
import { createCurrency, Currency } from "@/shared-kernel/domain/value-objects/currency";
import { createLocale, Locale } from "@/shared-kernel/domain/value-objects/locale";
import { createTimeZone, TimeZone } from "@/shared-kernel/domain/value-objects/time-zone";
import { Entity } from "@/shared-kernel/domain/entities/base-entity";

export type CreateUserInput = {
  username: string;
  email: string;
  displayName: string;
  locale: string;
  timeZone: string;
  defaultCurrency: string;
};

export type User = Entity & {
  username: Username;
  email: Email;
  displayName: DisplayName;
  locale: Locale;
  timeZone: TimeZone;
  defaultCurrency: Currency;
}

export function createUser(input: CreateUserInput): User {
  const username: Username = createUsername(input.username);
  const email: Email = createEmail(input.email);
  const displayName: DisplayName = createDisplayName(input.displayName);
  const locale: Locale = createLocale(input.locale);
  const timeZone: TimeZone = createTimeZone(input.timeZone);
  const defaultCurrency: Currency = createCurrency(input.defaultCurrency);

  return {
    username,
    email,
    displayName,
    locale,
    timeZone,
    defaultCurrency,
  } as User;
}
