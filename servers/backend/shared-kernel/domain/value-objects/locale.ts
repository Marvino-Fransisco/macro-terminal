import { ErrorException } from "../errors/error-exception";
import { LocaleError } from "../errors/locale.error";
import { MAX_LOCALE_LENGTH } from "../constants/locale";

export type Locale = string & {
  readonly __brand: "Locale";
};

export function createLocale(value: string): Locale {
  let locale: string;

  try {
    locale = new Intl.Locale(value.trim()).toString();
  } catch {
    throw new ErrorException(LocaleError.invalid);
  }

  if (locale.length > MAX_LOCALE_LENGTH) {
    throw new ErrorException(LocaleError.tooLong);
  }

  return locale as Locale;
}
