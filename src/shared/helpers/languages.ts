// The only list of languages. To add one: a line in LANGS, a file in `src/locales/`, and its import in `lib/i18n.ts`.

export type Dir = 'ltr' | 'rtl';

/** `value` is what the app stores and the name of the locale file; `tag` is the standard tag for <html lang> and Intl. */
export const LANGS = [
  { value: 'en', tag: 'en', label: 'English', dir: 'ltr' },
  { value: 'ar', tag: 'ar', label: 'العربية', dir: 'rtl' },
] as const;

export type Lang = (typeof LANGS)[number]['value'];

export const DEFAULT_LANG: Lang = 'en';

const STORAGE_KEY = 'locale';

export function loadStoredLang(): Lang {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return LANGS.find((l) => l.value === stored)?.value ?? DEFAULT_LANG;
  } catch {
    return DEFAULT_LANG; // storage unavailable
  }
}

export function storeLang(lang: Lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {}
}

export const tagOf = (lang: Lang): string => LANGS.find((l) => l.value === lang)?.tag ?? 'en';
export const dirOf = (lang: Lang): Dir => LANGS.find((l) => l.value === lang)?.dir ?? 'ltr';
