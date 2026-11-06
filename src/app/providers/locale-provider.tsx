import { Direction } from 'radix-ui';
import { createContext, type ReactNode, useContext, useEffect, useMemo } from 'react';

// Initialisation only: the language and text direction for the whole app. It reads no config and no storage,
// so a project decides where the values come from (props, settings, a store) and can read them anywhere with useLocale().

interface LocaleValue {
  locale: string;
  dir: 'ltr' | 'rtl';
}

const LocaleContext = createContext<LocaleValue>({ locale: 'en', dir: 'ltr' });

/** Sets <html lang dir> and flips Radix components for RTL. Defaults: English, left-to-right. */
export function LocaleProvider({
  locale = 'en',
  dir = 'ltr',
  children,
}: Partial<LocaleValue> & { children: ReactNode }) {
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale, dir]);

  const value = useMemo(() => ({ locale, dir }), [locale, dir]);

  return (
    <LocaleContext.Provider value={value}>
      <Direction.Provider dir={dir}>{children}</Direction.Provider>
    </LocaleContext.Provider>
  );
}

/** `{ locale, dir }`. Works without a provider too (English, left-to-right). */
export function useLocale() {
  return useContext(LocaleContext);
}
