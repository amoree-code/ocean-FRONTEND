---
"frontend-template": major
---

The folder structure is now the one the dashboards share: every feature has `CRUD/` and `ACTIONS/`, with `lib/`, `provider/`, `components/` and `shared/` at the top of `src/`. Text goes through i18next behind `useLocale().t()`, with typed keys in English and Arabic. New shared pieces: filter bar, page header, status badge, skeletons, toaster and general API error messages. An in-memory example feature shows the pattern, and `pnpm template:remove <example|home|login|all>` takes the demo parts out. The sidebar has labelled groups, sections that open to show their pages and a clearer active row; toasts appear in the top corner, and dialog footers are slimmer.
