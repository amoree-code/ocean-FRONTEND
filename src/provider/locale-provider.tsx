import { Direction } from 'radix-ui';
import { createContext, type ReactNode, useCallback, useContext, useEffect, useState } from 'react';
import { i18n, type TranslationKey } from '@/lib/i18n';
import {
  type Dir,
  dirOf,
  type Lang,
  loadStoredLang,
  storeLang,
  tagOf,
} from '@/shared/helpers/languages';

/** What `t` is, for code that takes it as an argument (schema factories). */
export type Translate = (key: TranslationKey, params?: Record<string, string | number>) => string;

type LocaleContextState = {
  lang: Lang;
  dir: Dir;
  /** Standard language tag for Intl and number/date formatting. */
  locale: string;
  setLang: (lang: Lang) => void;
  /** Translate a key of `src/locales/*.json`. */
  t: Translate;
};

const LocaleContext = createContext<LocaleContextState | undefined>(undefined);

// i18next is an implementation detail of this provider: the app calls useLocale().t(), never
// `i18next` directly, so a project can move its translations (Tolgee, a CDN) without touching call sites.
export function LocaleProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(loadStoredLang);
  const dir = dirOf(lang);
  const locale = tagOf(lang);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
    void i18n.changeLanguage(lang);
  }, [lang, locale, dir]);

  const setLang = useCallback((next: Lang) => {
    storeLang(next);
    setLangState(next);
  }, []);

  // Bound to `lang`, so the text changes in the same render as the direction.
  const t = useCallback<Translate>((key, params) => i18n.t(key, { ...params, lng: lang }), [lang]);

  return (
    <LocaleContext.Provider value={{ lang, dir, locale, setLang, t }}>
      <Direction.Provider dir={dir}>{children}</Direction.Provider>
    </LocaleContext.Provider>
  );
}

export const useLocale = () => {
  const context = useContext(LocaleContext);
  if (context === undefined) {
    throw new Error('useLocale must be used within a LocaleProvider');
  }
  return context;
};
