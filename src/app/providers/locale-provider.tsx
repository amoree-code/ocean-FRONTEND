import { Direction } from 'radix-ui';
import { createContext, type ReactNode, useContext, useEffect, useMemo, useState } from 'react';

// The active language and text direction for the whole app, changeable at runtime with setLocale().
// Any BCP 47 tag works ('en', 'ar', 'fr-CA'...): the direction comes from the language, so there is no list to maintain.
// The choice is saved in localStorage and restored on the next visit.

type Dir = 'ltr' | 'rtl';

interface LocaleValue {
  locale: string;
  dir: Dir;
  /** Switch the language now (and remember it). An invalid tag is ignored. */
  setLocale: (next: string) => void;
}

const storageKey = 'locale';
const rtlLanguages = new Set(['ar', 'ckb', 'dv', 'fa', 'he', 'ps', 'sd', 'ug', 'ur', 'yi']);

const directionOf = (locale: string): Dir =>
  rtlLanguages.has(locale.split('-')[0]?.toLowerCase() ?? '') ? 'rtl' : 'ltr';

/** The tag in canonical form, or null when it is not a valid language tag. */
function validTag(tag: unknown): string | null {
  try {
    return typeof tag === 'string' ? (Intl.getCanonicalLocales(tag)[0] ?? null) : null;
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

const LocaleContext = createContext<LocaleValue>({
  locale: 'en',
  dir: 'ltr',
  setLocale: () => {},
});

/** Sets <html lang dir>, flips Radix components for RTL, and provides useLocale(). Starts from the saved choice, else `defaultLocale`. */
export function LocaleProvider({
  defaultLocale = 'en',
  children,
}: {
  defaultLocale?: string;
  children: ReactNode;
}) {
  const [locale, setActive] = useState(() => readSaved() ?? validTag(defaultLocale) ?? 'en');
  const dir = directionOf(locale);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale, dir]);

  const value = useMemo<LocaleValue>(
    () => ({
      locale,
      dir,
      setLocale: (next) => {
        const tag = validTag(next);
        if (!tag) return;
        try {
          localStorage.setItem(storageKey, tag);
        } catch {
          // storage unavailable: the choice just lasts for this session
        }
        setActive(tag);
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

/** `{ locale, dir, setLocale }`. Works without a provider too (English, left-to-right, setLocale does nothing). */
export function useLocale() {
  return useContext(LocaleContext);
}
