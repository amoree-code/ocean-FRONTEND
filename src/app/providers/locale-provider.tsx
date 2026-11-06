import { Direction } from 'radix-ui';
import { type ReactNode, useEffect, useMemo, useState } from 'react';
import {
  createFormat,
  defaultLocale,
  directionOf,
  isLocale,
  type LocaleCode,
  LocaleContext,
  localeStorageKey,
} from '@/shared/hooks/use-locale';

function readStoredLocale(): LocaleCode {
  try {
    const stored = localStorage.getItem(localeStorageKey);
    return isLocale(stored) ? stored : defaultLocale;
  } catch {
    return defaultLocale;
  }
}

/** Holds the active language, keeps <html lang dir> in step, and flips Radix components for RTL. */
export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setActive] = useState<LocaleCode>(readStoredLocale);
  const dir = directionOf(locale);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale, dir]);

  const value = useMemo(
    () => ({
      locale,
      dir,
      format: createFormat(locale),
      setLocale: (next: LocaleCode) => {
        try {
          localStorage.setItem(localeStorageKey, next);
        } catch {
          // storage unavailable: the choice just lasts for this session
        }
        setActive(next);
      },
    }),
    [locale, dir],
  );

  return (
    <LocaleContext.Provider value={value}>
      <Direction.Provider dir={dir}>{children}</Direction.Provider>
    </LocaleContext.Provider>
  );
}
