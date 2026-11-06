import type auth from './locales/en/auth.json';
import type common from './locales/en/common.json';
import type errors from './locales/en/errors.json';
import type home from './locales/en/home.json';
import type items from './locales/en/items.json';
import type navigation from './locales/en/navigation.json';

// English is the source of truth: every key used in code must exist in it. The parity test
// (locales.test.ts) keeps the other languages in step. A new namespace is added here; i18n.ts discovers the JSON files by itself.
declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'common';
    resources: {
      auth: typeof auth;
      common: typeof common;
      errors: typeof errors;
      home: typeof home;
      items: typeof items;
      navigation: typeof navigation;
    };
  }
}
