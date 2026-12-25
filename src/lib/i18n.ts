import i18next from 'i18next';
import ar from '@/locales/ar.json';
import en from '@/locales/en.json';
import { DEFAULT_LANG, type Lang, loadStoredLang } from '@/shared/helpers/languages';

/** Every key of `locales/en.json`: a typo in `t('...')` is a type error. */
export type TranslationKey = keyof typeof en;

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
