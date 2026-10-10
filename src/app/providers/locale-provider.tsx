import { Direction } from 'radix-ui';
import { type ReactNode, useEffect } from 'react';
import { I18nextProvider } from 'react-i18next';
import { i18next } from '@/shared/i18n/i18n';
import { useLocale } from '@/shared/i18n/use-locale';

function DocumentLocale({ children }: { children: ReactNode }) {
  const { locale, dir } = useLocale();
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = dir;
  }, [locale, dir]);
  return <Direction.Provider dir={dir}>{children}</Direction.Provider>;
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  return (
    <I18nextProvider i18n={i18next}>
      <DocumentLocale>{children}</DocumentLocale>
    </I18nextProvider>
  );
}
