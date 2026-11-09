import { Direction } from 'radix-ui';
import { createContext, type ReactNode, useContext, useEffect, useState } from 'react';

// Language and text direction only; there are no translations. To add a language, add a line to LANGS.

export type Dir = 'ltr' | 'rtl';

export const LANGS = [
  { value: 'en', label: 'English', dir: 'ltr' },
  { value: 'ar', label: 'العربية', dir: 'rtl' },
] as const;

export type Lang = (typeof LANGS)[number]['value'];

const STORAGE_KEY = 'locale';

function loadStoredLang(): Lang {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return LANGS.find((l) => l.value === stored)?.value ?? 'en';
  } catch {
    return 'en'; // storage unavailable
  }
}

type LocaleContextState = {
  lang: Lang;
  dir: Dir;
  setLang: (lang: Lang) => void;
};

const LocaleContext = createContext<LocaleContextState | undefined>(undefined);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(loadStoredLang);
  const dir = LANGS.find((l) => l.value === lang)?.dir ?? 'ltr';

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {}
  }, [lang, dir]);

  return (
    <LocaleContext.Provider value={{ lang, dir, setLang }}>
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
