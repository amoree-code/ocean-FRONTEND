import { useTranslation } from 'react-i18next';

/** The only translation API components import. Replace this to remove i18n. */
export function useT(namespace?: string | string[]) {
  return useTranslation(namespace).t;
}
