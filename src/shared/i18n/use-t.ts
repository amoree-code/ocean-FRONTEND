import type { DefaultNamespace, FlatNamespace, Namespace, ParseKeys } from 'i18next';
import { useTranslation } from 'react-i18next';

/** Any `namespace:key` that exists in the English files. */
export type TranslationKey = {
  [N in FlatNamespace]: `${N}:${ParseKeys<N>}`;
}[FlatNamespace];

/** The only translation API components import. Replace this to remove i18n. Keys are type-checked against the English files. */
export function useT<const N extends Namespace = DefaultNamespace>(namespace?: N) {
  return useTranslation(namespace).t;
}

/**
 * For keys only known at runtime: route titles, zod messages. Pass a `TranslationKey` where you can;
 * the test in locales.test.ts keeps every language complete.
 */
export function useKeyT() {
  const { t } = useTranslation();
  return (key: TranslationKey | (string & {})) => (t as unknown as (key: string) => string)(key);
}
