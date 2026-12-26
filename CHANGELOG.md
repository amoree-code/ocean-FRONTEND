# frontend-template

## 2.0.1

### Patch Changes

- a1aded3: The template has an MIT license, and the README has the commands that start a new project from it. A project made from the template no longer publishes the template's version as its own first release.

## 2.0.0

### Major Changes

- 3476821: Errors have two handlers, and pages handle none themselves: what a form refuses is text under its field, and every failed request is a toast, sent once from the query client. "Try again" on a list that could not load asks the server again, a toast can be closed without closing the dialog under it, and a refused request is no longer repeated. The empty, error and not-found states share one card (`AppState`), and the loading and paging parts are simpler. `shared/` holds only the two handlers; query keys, pagination and languages moved to `lib/`. `pnpm template:remove` is gone: AGENTS.md lists what to delete for each demo part.

## 1.1.0

### Minor Changes

- 83216dd: A favicon (`public/favicon.svg`) that follows the browser's light or dark theme. React no longer logs a script tag error on every page: the unused `next-themes` script is marked as data.

## 1.0.0

### Major Changes

- 7d3bd41: The folder structure is now the one the dashboards share: every feature has `CRUD/` and `ACTIONS/`, with `lib/`, `provider/`, `components/` and `shared/` at the top of `src/`. Text goes through i18next behind `useLocale().t()`, with typed keys in English and Arabic. New shared pieces: filter bar, page header, status badge, skeletons, toaster and general API error messages. An in-memory example feature shows the pattern, and `pnpm template:remove <example|home|login|all>` takes the demo parts out. The sidebar has labelled groups, sections that open to show their pages and a clearer active row; toasts appear in the top corner, and dialog footers are slimmer.

### Minor Changes

- a8cd641: The header has a language switcher, and the choice is saved in localStorage. The sidebar user widget opens an account menu (name, email, Account, Billing, Notifications, Log out; placeholders until a project adds auth) that opens on the correct side in RTL. `VITE_API_URL` is required and must be a full URL. Knip is removed from the project and CI.
- 37dcd64: A login page at `/login` (from the shadcn `login-03` block, look only: Google, email and password), removable with `pnpm template:remove login`. Arabic text uses IBM Plex Sans Arabic, without the letter spacing that breaks joined letters. Work now goes through a `development` branch, and merging the version pull request publishes a GitHub release. `AGENTS.md` now covers tables, row actions, forms, TypeScript, translations, accessibility and branch names. Buttons and menu items show the hand cursor, and every field has a placeholder.

### Patch Changes

- 1657b5d: Update packages with security alerts (axios, zod, TanStack Router, Vite, shadcn and what they bring in): `pnpm audit` reports none. The size check uses `@size-limit/file` instead of the preset, which installed a headless browser it never used.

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
