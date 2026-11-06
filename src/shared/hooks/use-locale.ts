import { createContext, useContext } from 'react';
import app from '@/app/config/app.json';

// The one place components read the active language, text direction and display formats.
// Defaults and the list of languages live in src/app/config/app.json.

export type LocaleCode = keyof typeof app.locales;
export type Direction = 'ltr' | 'rtl';

export const defaultLocale = app.defaultLocale as LocaleCode;
export const localeStorageKey = 'locale';

export const isLocale = (value: unknown): value is LocaleCode =>
  typeof value === 'string' && value in app.locales;

export const directionOf = (locale: LocaleCode): Direction =>
  app.locales[locale].dir === 'rtl' ? 'rtl' : 'ltr';

/** Display formatting for a locale. Pages use these instead of hand-rolling Intl. */
export function createFormat(locale: LocaleCode) {
  return {
    number: (value: number) => new Intl.NumberFormat(locale).format(value),
    date: (value: string | number | Date) =>
      new Intl.DateTimeFormat(locale, { dateStyle: 'medium' }).format(new Date(value)),
    currency: (value: number, currency: string) =>
      new Intl.NumberFormat(locale, { style: 'currency', currency }).format(value),
    percent: (value: number) =>
      new Intl.NumberFormat(locale, {
        style: 'percent',
        maximumFractionDigits: 1,
        signDisplay: 'exceptZero',
      }).format(value),
  };
}

export interface LocaleValue {
  locale: LocaleCode;
  dir: Direction;
  setLocale: (next: LocaleCode) => void;
  format: ReturnType<typeof createFormat>;
}

export const LocaleContext = createContext<LocaleValue | null>(null);

export function useLocale() {
  const value = useContext(LocaleContext);
  if (!value) throw new Error('useLocale must be used inside <LocaleProvider>');
  return value;
}
