# Frontend Template

The starting point for every front-end project: a dashboard template that works with any backend and follows one
standard design system. It is deliberately neutral: no authentication, roles, translation library, mock backend or tests, because
every project needs something different there. It is set up so that both people and AI agents can build on it the same way.

React 19 · Vite · TypeScript (strict) · TanStack Router / Query / Table · React Hook Form + Zod ·
Tailwind v4 + shadcn/ui · axios · Playwright (config only) · Biome · Knip · Changesets

## Philosophy

1. **One template, every project.** A new project starts here, not from a blank folder. Fix a pattern once
   and every later project inherits the fix, so all projects look, behave and are structured the same way.
2. **Standard over custom.** Use the official tool before building one: shadcn/ui for components, TanStack for
   routing, data and tables, React Hook Form for forms. No other UI library, no global store, no second router.
3. **Backend-agnostic by design.** Pages never know the backend's shape. All adaptation (pagination, errors) lives in a few
   adapters in `src/shared/lib/http/`. Every HTTP failure becomes one typed `ApiError`, with one place that retries it and one that reports it.
   Switching backends means editing those files, not pages.
4. **A page owns its code.** Each page's components, services, queries, schemas, and types live next to it.
   Code moves to `shared/` only when two real pages need it. Nothing gets dumped in `utils/`.
5. **Add what you need, when you need it.** Auth, roles, translations and mocks are not built in. A small `useLocale()` gives language, direction and number/date formats. AGENTS.md says where each one goes when a project adds it.
6. **Every state is designed.** Loading, empty, error and denied states, in light and dark mode, on desktop
   and mobile. A screen isn't done until all of these work.
7. **Tokens, not magic numbers.** Spacing, colors and layout sizes come from design tokens, so a project gets its own look by changing tokens, not components.
8. **Delete freely.** The demo home and the example page can each be removed without breaking the rest.
9. **Verified, not assumed.** Type checks, lint, a dead-code check and a bundle-size budget
   gate every change. Changesets record every change.
10. **Ready for AI.** [AGENTS.md](AGENTS.md) holds the rules every AI agent follows here, so AI-written code matches
    hand-written code.

## Goals

- Start a new production-ready front-end in minutes: a sidebar layout, a data table, forms, full HTTP error handling and a not-found page are already there.
- Give every project the same look and the same patterns, so moving between projects costs nothing.
- Use logical CSS classes everywhere, so RTL works by adding a language with `dir: rtl` to `app.json`.
- Stay fast: the entry chunk must stay under a 200 kB gzipped budget (`pnpm size`).
- Stay maintainable by people and AI agents alike, with the rules written down and checked in CI.

**Non-goals:** a published component library, server-side rendering, a backend, or a deployment recipe.
Each project chooses its own hosting.

## Quick start

```bash
pnpm install
pnpm dev          # needs a backend: see "Connect a backend"
```

Set `VITE_DEVTOOLS=true` to show the Router/Query devtools.

| Command | Purpose |
|---|---|
| `pnpm dev` · `pnpm build` · `pnpm preview` | develop · production build · serve the build |
| `pnpm typecheck` · `pnpm lint` | read-only checks (`pnpm lint:fix` writes) |
| `pnpm knip` · `pnpm size` | dead code · bundle budget |
| `pnpm e2e` | Playwright, only while verifying a change: write specs in `e2e/`, run them, then delete them |
| `pnpm ci` | everything CI runs, in order |
| `pnpm changeset` | record a change (required on every pull request) |

## Start a new project from this template

On GitHub: Settings → General → tick **Template repository**, then **Use this template** creates a clean copy with no history.
Without GitHub, copy the folder without `.git`.

1. Run `pnpm install`. Rename `name` in `package.json`, set `version` to `0.1.0`, reset `CHANGELOG.md`, and set `appName`
   in `src/app/config/app.json` (the other defaults live there too) and the title in `index.html`.
2. Replace the brand icon in `src/shared/components/layout/app-sidebar.tsx` with the project logo.
3. Adjust theme tokens in `src/app/styles/tokens.css` and layout tokens in `src/app/styles/layout.css`.
4. Keep or replace the dashboard shell (below).
5. Add pages by copying `routes/_dashboard/example-page` and renaming it. Replace the reference home (shadcn `dashboard-01`, adapted in `routes/_dashboard/-home/`) with the project's own widgets, and delete `example-page` once you no longer need it. The home was added with `npx shadcn@latest add dashboard-01`, then moved into the folder structure with plain text; do not re-run that command, it writes files outside the folder structure.
6. Copy `.env.example` to `.env`, then connect the backend (below).

## Optional module: dashboard shell

Keep it when the app is a sidebar dashboard. To remove it, replace `routes/_dashboard/route.tsx` and delete `shared/components/layout`
(details in [AGENTS.md](AGENTS.md)).

## Connect a backend

1. Set `VITE_API_URL` (or `VITE_API_PROXY_TARGET` to proxy `/api` in dev).
2. Adapt only `src/shared/lib/http/`: `http-client.ts` (base URL, timeout, pagination shape) and `error.ts`
   (how the backend reports errors, and what users read for each error code).
3. Point the page services under `src/routes/**/-services/` at the real endpoints and types.
4. Decide what a failed request does to the user in `src/main.tsx` (the template shows one toast per error code).

## HTTP errors

Every request failure leaves `httpClient` as an `ApiError` with a `code`, `status`, optional `fieldErrors` and `requestId`, and a
fixed user-facing message (raw backend text is never shown). Queries retry only when trying again can help (network, timeout, 5xx).
Failed mutations, and failed refreshes of data already on screen, go to one global handler; a failed first load shows the route's error view.
Details in [AGENTS.md](AGENTS.md) under "HTTP errors".

## Adding auth, translations or mocks

They are not built in. [AGENTS.md](AGENTS.md) ("Adding what the template leaves out") says where each one goes.

**Remove a page:** delete `src/routes/_dashboard/<page>`, then run `pnpm typecheck`.

## Changes and releases

Every pull request includes a changeset: run `pnpm changeset`, or `pnpm changeset --empty` when nothing user-facing changed.
CI fails a pull request without one. Merging to `main` opens a **Version Packages** pull request that bumps the version and
writes `CHANGELOG.md`; merging that pull request is the release. One-time setup per repository: Settings → Actions → General →
"Allow GitHub Actions to create and approve pull requests".
