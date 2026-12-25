import i18next from 'i18next';
import ar from '@/locales/ar.json';
import en from '@/locales/en.json';

export type Dir = 'ltr' | 'rtl';

/**
 * The only list of languages. To add one: a line here, its file in `src/locales/`, and its import above.
 * `value` is what the app stores and the name of the file; `tag` is the standard tag for <html lang> and Intl.
 */
export const LANGS = [
  { value: 'en', tag: 'en', label: 'English', dir: 'ltr' },
  { value: 'ar', tag: 'ar', label: 'العربية', dir: 'rtl' },
] as const;

export type Lang = (typeof LANGS)[number]['value'];

/** Every key of `locales/en.json`: a typo in `t('...')` is a type error. */
export type TranslationKey = keyof typeof en;

const DEFAULT_LANG: Lang = 'en';
const STORAGE_KEY = 'locale';

export function loadStoredLang(): Lang {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return LANGS.find(({ value }) => value === stored)?.value ?? DEFAULT_LANG;
  } catch {
    return DEFAULT_LANG; // storage unavailable
  }
}

export function storeLang(lang: Lang) {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {}
}

// `satisfies` makes a language that misses a key a type error too.
const translations = { en, ar } satisfies Record<Lang, Record<TranslationKey, string>>;

export const i18n = i18next.createInstance();

void i18n.init({
  lng: loadStoredLang(),
  fallbackLng: DEFAULT_LANG,
  resources: Object.fromEntries(
    Object.entries(translations).map(([lang, translation]) => [lang, { translation }]),
  ),
  // Keys are flat ("items.create.title"), so a dot is part of the name, not a level.
  keySeparator: false,
  nsSeparator: false,
  // React already escapes what it renders.
  interpolation: { escapeValue: false },
  initAsync: false,
});
