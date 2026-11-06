import i18next from 'i18next';
import { Direction } from 'radix-ui';
import { type ReactNode, useEffect, useMemo } from 'react';
import { I18nextProvider, initReactI18next, useTranslation } from 'react-i18next';
import ar from '@/shared/lib/locales/ar.json';
import en from '@/shared/lib/locales/en.json';

// Language, text direction and translations for the whole app, built on i18next.
// English and Arabic ship in shared/lib/locales/*.json. Change the language at runtime with setLocale();
// the choice is saved in localStorage. To add a language: add shared/lib/locales/<code>.json, then list it in `languages` and `resources` below, and in the switcher.

type Dir = 'ltr' | 'rtl';

const languages = ['en', 'ar']; // one translation file each, in shared/lib/locales
const defaultLocale = 'en';
const storageKey = 'locale';
const rtlLanguages = new Set(['ar', 'ckb', 'dv', 'fa', 'he', 'ps', 'sd', 'ug', 'ur', 'yi']);

// English is the source of truth: t('some.key') is type-checked against en.json.
declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'translation';
    resources: { translation: typeof en };
  }
}

const directionOf = (locale: string): Dir =>
  rtlLanguages.has(locale.split('-')[0]?.toLowerCase() ?? '') ? 'rtl' : 'ltr';

/** The tag in canonical form ('ar-EG' stays 'ar-EG'), or null when it is invalid or not a supported language. */
function validTag(tag: unknown): string | null {
  try {
    const canonical = typeof tag === 'string' ? Intl.getCanonicalLocales(tag)[0] : undefined;
    return canonical && languages.includes(canonical.split('-')[0] ?? '') ? canonical : null;
  } catch {
    return null;
  }
}

function readSaved(): string | null {
  try {
    return validTag(localStorage.getItem(storageKey));
  } catch {
    return null; // storage unavailable
  }
}

void i18next.use(initReactI18next).init({
  resources: { en: { translation: en }, ar: { translation: ar } },
  lng: readSaved() ?? defaultLocale,
  fallbackLng: defaultLocale,
  supportedLngs: languages,
  nonExplicitSupportedLngs: true, // ar-EG uses ar
  interpolation: { escapeValue: false },
});

/** Sets <html lang dir>, flips Radix components for RTL, and provides translations to the app. */
export function LocaleProvider({ children }: { children: ReactNode }) {
  const locale = useLocale().locale;
  const dir = directionOf(locale);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale, dir]);

  return (
    <I18nextProvider i18n={i18next}>
      <Direction.Provider dir={dir}>{children}</Direction.Provider>
    </I18nextProvider>
  );
}

/** `{ locale, dir, setLocale }`. `s etLocale('ar')` switches the language everywhere and remembers it; an invalid or unsupported tag is ignored. */
export function useLocale() {
  const { i18n } = useTranslation();
  const locale = i18n.language || defaultLocale;
  return useMemo(
    () => ({
      locale,
      dir: directionOf(locale),
      setLocale: (next: string) => {
        const tag = validTag(next);
        if (!tag) return;
        try {
          localStorage.setItem(storageKey, tag);
        } catch {
          // storage unavailable: the choice just lasts for this session
        }
        void i18n.changeLanguage(tag);
      },
    }),
    [locale, i18n],
  );
}

/** The translation function: `const t = useT(); t('common.next')`. Keys are type-checked against en.json. */
export function useT() {
  return useTranslation().t;
}
