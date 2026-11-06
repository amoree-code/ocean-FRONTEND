import { useTranslation } from 'react-i18next';
import { changeLocale } from './i18n';
import { defaultLocale, isLocale, type LocaleCode, locales } from './locale-config';

export function useLocale() {
  const { i18n } = useTranslation();
  const locale: LocaleCode = isLocale(i18n.language) ? i18n.language : defaultLocale;

  return { locale, dir: locales[locale].dir, setLocale: changeLocale };
}
