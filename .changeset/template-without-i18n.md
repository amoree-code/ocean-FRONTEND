---
"frontend-template": minor
---

i18next is removed. `LocaleProvider` only handles language and direction: `useLocale()` returns `lang`, `dir` and `setLang()` (the choice is saved in localStorage), with a language switcher in the header. Text in components is plain English, and the shared `getErrorMessage` handler and `shared/lib/locales` are gone. The sidebar user widget opens an account menu (name, email, Account, Billing, Notifications, Log out; placeholders until a project adds auth) that opens on the correct side in RTL. `VITE_API_URL` is required and must be a full URL. Knip is removed from the project and CI; docs no longer mention the removed example page.
