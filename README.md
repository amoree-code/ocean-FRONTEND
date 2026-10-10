# Frontend Template

The starting point for every front-end project: a bilingual (English/Arabic, LTR/RTL) dashboard template
that works with any backend and follows one standard design system. It is set up so that both people and AI agents can build on it the same way.

React 19 · Vite · TypeScript (strict) · TanStack Router / Query / Table · React Hook Form + Zod ·
Tailwind v4 + shadcn/ui · i18next · MSW · Vitest · Playwright · Biome · Knip · Changesets

## Philosophy

1. **One template, every project.** A new project starts here, not from a blank folder. Fix a pattern once
   and every later project inherits the fix, so all projects look, behave and are structured the same way.
2. **Standard over custom.** Use the official tool before building one: shadcn/ui for components, TanStack for
   routing, data and tables, React Hook Form for forms. No other UI library, no global store, no second router.
3. **Backend-agnostic by design.** Pages never know the backend's shape. All adaptation (auth, pagination,
   errors, user, token storage) lives in a few adapters in `src/shared/lib/`. Switching backends means editing those files, not pages.
4. **A page owns its code.** Each page's components, services, queries, schemas, types and tests live next to it.
   Code moves to `shared/` only when two real pages need it. Nothing gets dumped in `utils/`.
5. **RTL and i18n from day one.** Arabic is a first-class language, not something added later. Use logical CSS only,
   keep every string in a translation file, and format numbers and dates for the active locale.
6. **Every state is designed.** Loading, empty, error and access-denied states, in light and dark mode, on desktop
   and mobile. A screen isn't done until all of these work.
7. **Tokens, not magic numbers.** Spacing, colors and layout sizes come from design tokens, so a project gets its own look by changing tokens, not components.
8. **Delete freely.** Mocks, i18n, the demo home and the example page can each be removed without breaking the rest.
9. **Verified, not assumed.** Type checks, lint, unit and end-to-end tests, a dead-code check and a bundle-size budget
   gate every change. Changesets record every change.
10. **Ready for AI.** [AGENTS.md](AGENTS.md) holds the rules every AI agent follows here, so AI-written code matches
    hand-written code.

## Goals

- Start a new production-ready front-end in minutes: auth, roles, a guarded layout, a sidebar, a data table, forms, errors and a not-found page are already there.
- Give every project the same look and the same patterns, so moving between projects costs nothing.
- Ship Arabic and English with correct RTL in every component.
- Stay fast: the entry chunk must stay under a 200 kB gzipped budget (`pnpm size`).
- Stay maintainable by people and AI agents alike, with the rules written down and checked in CI.

**Non-goals:** a published component library, server-side rendering, a backend, or a deployment recipe.
Each project chooses its own hosting.

## Quick start

```bash
pnpm install
pnpm dev          # MSW mocks the backend, so it runs immediately
```

Mock accounts (mock backend only): `admin@example.com / admin123`, `user@example.com / user123`; `/register` creates more.
Set `VITE_DEVTOOLS=true` to show the Router/Query devtools.

| Command | Purpose |
|---|---|
| `pnpm dev` · `pnpm build` · `pnpm preview` | develop · production build · serve the build |
| `pnpm typecheck` · `pnpm lint` · `pnpm test` | read-only checks (`pnpm lint:fix` writes) |
| `pnpm e2e` | Playwright smoke suite (desktop + mobile) |
| `pnpm knip` · `pnpm size` | dead code · bundle budget |
| `pnpm ci` | everything CI runs, in order |
| `pnpm gen:page <plural> [singular]` | new page generated from `example-page` |
| `pnpm changeset` | record a change (required on every pull request) |

## Start a new project from this template

1. Copy the template into a new repository and run `pnpm install`.
2. Rename `name` in `package.json`, set `version` to `0.1.0`, and delete `CHANGELOG.md` if it exists.
3. Set `appName` in `src/shared/i18n/locales/{en,ar}/common.json` and replace the brand icon in
   `src/shared/components/layout/app-sidebar.tsx` with the project logo.
4. Adjust theme tokens in `src/app/styles/tokens.css` and layout tokens in `src/app/styles/layout.css`.
5. Set the role names in `src/app/config/roles.ts`.
6. Add pages with `pnpm gen:page <name>`. Delete `example-page` and the demo content in `routes/_dashboard/-home` once you no longer need them.
7. Copy `.env.example` to `.env`, then connect the backend (below).

## Connect a real backend

1. Set `VITE_API_MOCK=false`, then set `VITE_API_URL` (or `VITE_API_PROXY_TARGET` to proxy `/api` in dev).
2. Adapt only `src/shared/lib/`: `http/api-config.ts` (auth endpoints), `http/normalize-pagination.ts`,
   `http/normalize-error.ts`, `user/normalize-user.ts` (user and role shape), `tokens/token-store.ts` (where the token lives).
3. Point the page services under `src/routes/**/-services/` at the real endpoints and types.
4. When done, delete `src/mocks`, `public/mockServiceWorker.js` and the `msw` dependency.

**Remove i18n:** delete `src/shared/i18n` and `src/app/providers/locale-provider.tsx`, drop the provider from `app-providers.tsx`,
remove `i18next`/`react-i18next`, and replace `useT` calls with plain text.
**Remove a page:** delete `src/routes/_dashboard/<page>` and its `shared/i18n/locales/*/<page>.json`, then run `pnpm typecheck`.

## Changes and releases

Every pull request includes a changeset: run `pnpm changeset`, or `pnpm changeset --empty` when nothing user-facing changed.
CI fails a pull request without one. Merging to `main` opens a **Version Packages** pull request that bumps the version and
writes `CHANGELOG.md`; merging that pull request is the release. One-time setup per repository: Settings → Actions → General →
"Allow GitHub Actions to create and approve pull requests".
