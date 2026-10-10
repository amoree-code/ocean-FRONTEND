import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';
import {
  defaultLocale,
  fallbackChain,
  isLocale,
  type LocaleCode,
  localeStorageKey,
} from './locale-config';

type Resources = Record<string, Record<string, Record<string, unknown>>>;

// locales/<lang>/<namespace>.json -> resources[lang][namespace]
const files = import.meta.glob<Record<string, unknown>>('./locales/*/*.json', {
  eager: true,
  import: 'default',
});

const resources: Resources = {};
for (const [path, content] of Object.entries(files)) {
  const [, lang, file] = path.match(/locales\/([^/]+)\/([^/]+)\.json$/) ?? [];
  if (!lang || !file) continue;
  resources[lang] ??= {};
  resources[lang][file] = content;
}

function readStoredLocale(): LocaleCode {
  try {
    const stored = localStorage.getItem(localeStorageKey);
    return isLocale(stored) ? stored : defaultLocale;
  } catch {
    return defaultLocale;
  }
}

void i18next.use(initReactI18next).init({
  resources,
  lng: readStoredLocale(),
  fallbackLng: fallbackChain,
  defaultNS: 'common',
  ns: ['common'],
  interpolation: { escapeValue: false },
  saveMissing: import.meta.env.DEV,
  missingKeyHandler: (_langs, ns, key) => {
    if (import.meta.env.DEV) console.warn(`[i18n] missing key "${ns}:${key}"`);
  },
});

export { i18next };
