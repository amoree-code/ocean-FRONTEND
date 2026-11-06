# frontend-template

## 0.3.0

### Minor Changes

- 75abd88: `LocaleProvider` is now changeable at runtime: `useLocale()` returns `setLocale()`, the choice is saved in localStorage, any language tag works and the text direction comes from the language.
- 735f503: English and Arabic through i18next, built into `LocaleProvider`: `useT()`, `useLocale()` with `setLocale()` (saved choice, direction from language), a language switcher in the header, typed translation keys, translated shared UI and API error messages. Translations live in `src/shared/lib/locales/{en,ar}.json`.
- 2643ba6: Sidebar footer shows a user widget (avatar, name, email). HTTP code is two files: the axios setup and `getErrorMessage()`, with no global error toasts. `LocaleProvider` is initialisation only (`locale`, `dir`). App name comes from `VITE_APP_NAME`; `app.json`, the query folder and the example page are removed.

## 0.2.1

### Patch Changes

- HTTP code is now two files (`http-client.ts` for axios setup, `error.ts` for errors, messages and the global handler). App defaults moved to `app.json`. Added a minimal `LocaleProvider` and `useLocale()` (language, direction, number/date formats) without any translation files.

## 0.2.0

### Minor Changes

- Template no longer ships authentication, i18n or a user/token layer. Added full HTTP error handling: a typed `ApiError`, timeout/network/status mapping, a retry policy, a global error handler and friendly messages. Playwright config is kept for temporary verification (specs are deleted after use).

## 0.1.0

### Minor Changes

- 593ebd6: Template is now neutral: no mock backend, no roles, no tests or scripts, and the dashboard-01 reference home is kept. Rules are split into core rules and optional modules (i18n/RTL, dashboard shell). i18n now has typed keys, on-demand languages and browser-language detection.
