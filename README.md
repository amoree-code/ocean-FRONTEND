# Frontend Template

The starting point for every front-end project: a dashboard template that works with any backend and follows one
standard design system. It is deliberately neutral: no authentication, roles, WebSocket, mock backend or tests, because
every project needs something different there. It is set up so that both people and AI agents can build on it the same way.

React 19 · Vite · TypeScript (strict) · TanStack Router / Query / Table · React Hook Form + Zod ·
Tailwind v4 + shadcn/ui · axios · i18next · Playwright (config only) · Biome · Changesets

## Philosophy

1. **One template, every project.** A new project starts here, not from a blank folder. Fix a pattern once
   and every later project inherits the fix, so all projects look, behave and are structured the same way.
2. **Standard over custom.** Use the official tool before building one: shadcn/ui for components, TanStack for
   routing, data and tables, React Hook Form for forms. No other UI library, no global store, no second router.
3. **Backend-agnostic by design.** Pages never know the backend's shape. All adaptation (pagination, errors) lives in a few
   files: `src/lib/axios.ts`, `src/shared/helpers/apiErrors.ts` and `src/shared/types/pagination.ts`.
   Switching backends means editing those files, not pages.
4. **A feature owns its code.** Its list and create form live in `CRUD/`, every other operation in its own `ACTIONS/` folder.
   Code moves to `shared/` only when two real features need it. Nothing gets dumped in `utils/`.
5. **Add what you need, when you need it.** Auth, roles, WebSocket and mocks are not built in; AGENTS.md says where each one goes.
   Text is translated with i18next behind one hook: `useLocale()` gives `t`, `lang`, `dir`, `locale` and `setLang()`.
6. **Every state is designed.** Loading, empty, error and denied states, in light and dark mode, on desktop
   and mobile. A screen isn't done until all of these work.
7. **Tokens, not magic numbers.** Spacing, colors and layout sizes come from design tokens, so a project gets its own look by changing tokens, not components.
8. **Delete freely.** `pnpm template:remove` takes out the demo home and the example feature without breaking the rest, and CI proves it.
9. **Verified, not assumed.** Type checks, lint and a bundle-size budget
   gate every change. Changesets record every change.
10. **Ready for AI.** [AGENTS.md](AGENTS.md) holds the rules every AI agent follows here, so AI-written code matches
    hand-written code.

## Goals

- Start a new production-ready front-end in minutes: a sidebar layout, a data table, forms, full HTTP error handling and a not-found page are already there.
- Give every project the same look and the same patterns, so moving between projects costs nothing.
- Use logical CSS classes everywhere, so RTL works as soon as `setLang('ar')` (or any RTL language) is called.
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
| `pnpm size` | bundle budget |
| `pnpm e2e` | Playwright, only while verifying a change: write specs in `e2e/`, run them, then delete them |
| `pnpm ci` | everything CI runs, in order |
| `pnpm template:remove <example\|home\|login\|all>` | delete a demo part, with its packages |
| `pnpm changeset` | record a change (required on every pull request) |

## Start a new project from this template

On GitHub, **Use this template** creates a clean copy with no history.
Without GitHub, copy the folder without `.git`. Then create the `development` branch: all work starts there.

1. Run `pnpm install`. Rename `name` in `package.json`, set `version` to `0.1.0`, reset `CHANGELOG.md`, and set the app name
   as `VITE_APP_NAME` (default in `src/env.ts`) and the title in `index.html`.
2. Put the project logo in place of the brand icon in `src/components/sidebar/AppSidebar.tsx`, `src/routes/_auth/route.tsx` (when login stays) and `public/favicon.svg`.
3. Adjust theme tokens in `src/styles.css` and `src/styles/tokens.css`, and layout tokens in `src/styles/layout.css`.
4. Build the first feature by copying the shape of `src/routes/_dashboard/example/`, and add its line to `sidebarData.ts`, `keys.ts` and the locale files.
5. Commit, then run `pnpm template:remove all` to drop the example, the demo home and the login page (keep login with `example` and `home` instead).
6. Copy `.env.example` to `.env`, then connect the backend (below).

## Connect a backend

1. Set `VITE_API_URL` to the backend's full URL (required, validated as a URL). To avoid CORS in dev, keep `http://localhost:5173/api` and set `VITE_API_PROXY_TARGET` to the backend so Vite proxies `/api`.
2. Adapt `src/lib/axios.ts` (base URL, headers), `src/shared/types/pagination.ts` (the list envelope) and `src/shared/helpers/apiErrors.ts` (error shapes).
3. Write each feature's `services.ts` files against the real endpoints. The example's keep their data in memory and show the axios call in a comment.

## HTTP errors

`t(apiErrorKey(error))` gives the message for any failed request; raw backend text is never shown. A failed page load shows `ErrorView`.

## Adding auth, roles, WebSocket or mocks

They are not built in. [AGENTS.md](AGENTS.md) ("Adding what the template leaves out") says where each one goes.

**Remove a page:** delete `src/routes/_dashboard/<feature>` and its lines in `sidebarData.ts`, `keys.ts` and the locale files, then run `pnpm typecheck`.

## Changes and releases

Every pull request includes a changeset: run `pnpm changeset`, or `pnpm changeset --empty` when nothing user-facing changed.
CI fails a pull request without one.

```mermaid
flowchart LR
  F["feature branch<br/>+ changeset"] -->|pull request, CI| D[development]
  D -->|pull request, CI| M[main]
  M -->|changesets waiting| V["Version Packages<br/>pull request"]
  V -->|merge| R["tag + GitHub release"]
  R -.->|merged back| D
```

| Workflow | Runs on | Does |
|---|---|---|
| `ci.yml` | every pull request, pushes to `development` and `main` | types, lint, build, size; a pull request into `main` must come from `development` |
| `changeset-check.yml` | every pull request | fails without a changeset |
| `template-remove.yml` | the template repository only | each demo part comes out cleanly |
| `release.yml` | pushes to `main` | Version Packages, then the tag, the GitHub release and the merge back |

GitHub does not start the checks of the Version Packages pull request by itself: open it and choose **Approve workflows to run**.
Hosting is the project's choice; its deploy job goes in `release.yml` after `release`.
One-time setup per repository: Settings → Actions → General →
"Allow GitHub Actions to create and approve pull requests".
