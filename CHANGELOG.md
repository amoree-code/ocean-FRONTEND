# frontend-template

## 0.2.1

### Patch Changes

- HTTP code is now two files (`http-client.ts` for axios setup, `error.ts` for errors, messages and the global handler). App defaults moved to `app.json`. Added a minimal `LocaleProvider` and `useLocale()` (language, direction, number/date formats) without any translation files.

## 0.2.0

### Minor Changes

- Template no longer ships authentication, i18n or a user/token layer. Added full HTTP error handling: a typed `ApiError`, timeout/network/status mapping, a retry policy, a global error handler and friendly messages. Playwright config is kept for temporary verification (specs are deleted after use).

## 0.1.0

### Minor Changes

- 593ebd6: Template is now neutral: no mock backend, no roles, no tests or scripts, and the dashboard-01 reference home is kept. Rules are split into core rules and optional modules (i18n/RTL, dashboard shell). i18n now has typed keys, on-demand languages and browser-language detection.
