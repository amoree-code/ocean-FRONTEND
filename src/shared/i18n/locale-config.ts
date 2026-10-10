export const locales = {
  en: { label: 'English', dir: 'ltr' },
  ar: { label: 'العربية', dir: 'rtl' },
} as const;

export type LocaleCode = keyof typeof locales;
export const localeCodes = Object.keys(locales) as LocaleCode[];
export const defaultLocale: LocaleCode = 'en';
export const fallbackChain: LocaleCode[] = ['en'];
export const localeStorageKey = 'locale';

export function isLocale(value: unknown): value is LocaleCode {
  return typeof value === 'string' && value in locales;
}
