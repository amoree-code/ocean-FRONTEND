# Frontend Template

The starting point for every front-end project: a dashboard template that works with any backend and follows one
standard design system. It ships with optional modules (English/Arabic with RTL, roles, dashboard shell, mock backend)
that a project keeps or removes. It is set up so that both people and AI agents can build on it the same way.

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
5. **i18n and RTL are a module, on by default.** While it is kept, Arabic is a first-class language: logical CSS only,
   every string in a translation file, numbers and dates formatted for the active locale. A project that does not need it removes it.
6. **Every state is designed.** Loading, empty, error and access-denied states, in light and dark mode, on desktop
   and mobile. A screen isn't done until all of these work.
7. **Tokens, not magic numbers.** Spacing, colors and layout sizes come from design tokens, so a project gets its own look by changing tokens, not components.
8. **Delete freely.** Mocks, i18n, roles, the demo home and the example page can each be removed without breaking the rest.
9. **Verified, not assumed.** Type checks, lint, unit and end-to-end tests, a dead-code check and a bundle-size budget
   gate every change. Changesets record every change.
10. **Ready for AI.** [AGENTS.md](AGENTS.md) holds the rules every AI agent follows here, so AI-written code matches
    hand-written code.

## Goals

- Start a new production-ready front-end in minutes: auth, roles, a guarded layout, a sidebar, a data table, forms, errors and a not-found page are already there.
- Give every project the same look and the same patterns, so moving between projects costs nothing.
- Ship Arabic and English with correct RTL in every component (while the i18n module is kept).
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
| `pnpm init:project <name> "<App name>" ["<اسم>"]` | rename the package, reset version and changelog, set the app name |
| `pnpm changeset` | record a change (required on every pull request) |

## Start a new project from this template

On GitHub: Settings → General → tick **Template repository**, then **Use this template** creates a clean copy with no history.
Without GitHub, copy the folder without `.git`.

1. Run `pnpm install`, then `pnpm init:project <package-name> "<App name>" ["<Arabic name>"]`. It renames the package,
   sets the version to `0.1.0`, resets `CHANGELOG.md`, and sets the app name in the translations and `index.html`.
2. Replace the brand icon in `src/shared/components/layout/app-sidebar.tsx` with the project logo.
3. Adjust theme tokens in `src/app/styles/tokens.css` and layout tokens in `src/app/styles/layout.css`.
4. Decide which modules to keep (below). Set the role names in `src/app/config/roles.ts` if roles stay.
5. Add pages with `pnpm gen:page <name>`. Replace the reference home (shadcn `dashboard-01`, adapted in `routes/_dashboard/-home/`) with the project's own widgets, and delete `example-page` once you no longer need it. The home was added with `npx shadcn@latest add dashboard-01`, then translated and moved to follow the rules; do not re-run that command, it writes files outside the folder structure.
6. Copy `.env.example` to `.env`, then connect the backend (below).

## Optional modules

Every module is on by default. The exact removal steps are in [AGENTS.md](AGENTS.md) under "Optional modules";
after removing one, delete its section from your copy of `AGENTS.md`.

| Module | Keep when | Remove |
|---|---|---|
| i18n and RTL | the product needs Arabic/RTL or more than one language | see below |
| Roles | different users see different pages | `roles.ts`, `shared/lib/access`, `require-role.ts`, `role-gate.tsx` |
| Dashboard shell | the app is a sidebar dashboard | replace `routes/_dashboard/route.tsx`, delete `shared/components/layout` |
| Mocks | you need a backend-free dev and test run | see "Connect a real backend" |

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
