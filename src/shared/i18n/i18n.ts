import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';
import {
  defaultLocale,
  fallbackChain,
  isLocale,
  type LocaleCode,
  localeStorageKey,
} from './locale-config';

// locales/<lang>/<namespace>.json, loaded on demand: a visitor downloads only the languages they use.
const files = import.meta.glob<Record<string, unknown>>('./locales/*/*.json', {
  import: 'default',
});

const namespaces = [
  ...new Set(Object.keys(files).flatMap((path) => path.match(/\/([^/]+)\.json$/)?.[1] ?? [])),
];

async function loadLocale(lang: LocaleCode) {
  await Promise.all(
    Object.entries(files).map(async ([path, load]) => {
      const [, pathLang, namespace] = path.match(/locales\/([^/]+)\/([^/]+)\.json$/) ?? [];
      if (pathLang !== lang || !namespace) return;
      i18next.addResourceBundle(lang, namespace, await load(), true, true);
    }),
  );
}

/** Saved choice first, then the browser's languages, then the default. */
function detectLocale(): LocaleCode {
  try {
    const stored = localStorage.getItem(localeStorageKey);
    if (isLocale(stored)) return stored;
  } catch {
    // storage unavailable: fall through to the browser language
  }
  const browser = navigator.languages?.map((tag) => tag.split('-')[0]) ?? [];
  return browser.find(isLocale) ?? defaultLocale;
}

/** Call once before the first render. */
export async function initI18n() {
  const lng = detectLocale();
  await i18next.use(initReactI18next).init({
    lng,
    fallbackLng: fallbackChain,
    defaultNS: 'common',
    ns: namespaces,
    resources: {},
    partialBundledLanguages: true,
    interpolation: { escapeValue: false },
    saveMissing: import.meta.env.DEV,
    missingKeyHandler: (_langs, ns, key) => {
      if (import.meta.env.DEV) console.warn(`[i18n] missing key "${ns}:${key}"`);
    },
  });
  await Promise.all([...new Set([lng, ...fallbackChain])].map(loadLocale));
}

/** Loads the language, remembers the choice, then switches, so the UI never shows missing keys. */
export async function changeLocale(next: LocaleCode) {
  await loadLocale(next);
  try {
    localStorage.setItem(localeStorageKey, next);
  } catch {
    // storage unavailable: the choice just lasts for this session
  }
  await i18next.changeLanguage(next);
}

export { i18next };
