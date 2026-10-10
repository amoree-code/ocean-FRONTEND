import { useTranslation } from 'react-i18next';
import {
  defaultLocale,
  isLocale,
  type LocaleCode,
  localeStorageKey,
  locales,
} from './locale-config';

export function useLocale() {
  const { i18n } = useTranslation();
  const locale: LocaleCode = isLocale(i18n.language) ? i18n.language : defaultLocale;

  function setLocale(next: LocaleCode) {
    try {
      localStorage.setItem(localeStorageKey, next);
    } catch {
      // storage unavailable: the choice just lasts for this session
    }
    void i18n.changeLanguage(next);
  }

  return { locale, dir: locales[locale].dir, setLocale };
}
