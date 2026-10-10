# Frontend Template

Backend-agnostic dashboard template: React 19, Vite, TypeScript (strict), TanStack Router/Query/Table,
React Hook Form + Zod, Tailwind v4 + shadcn/ui, i18next (en/ar, RTL), MSW, Vitest, Playwright, Biome, Knip, Changesets.

## Quick start

```bash
pnpm install
pnpm dev          # runs immediately: MSW mocks the backend in dev
```

Mock accounts (mock backend only): `admin@example.com / admin123`, `user@example.com / user123`; `/register` creates more.
Router/Query devtools are off by default (they overlay the page); set `VITE_DEVTOOLS=true` to show them.

## Commands

| Command | Purpose |
|---|---|
| `pnpm dev` / `pnpm build` / `pnpm preview` | develop / production build / serve build |
| `pnpm typecheck` · `pnpm lint` · `pnpm test` | read-only checks (`pnpm lint:fix` writes) |
| `pnpm e2e` | Playwright smoke suite (desktop + mobile) |
| `pnpm knip` · `pnpm size` | dead code / bundle budget |
| `pnpm ci` | everything CI runs, in order |
| `pnpm gen:page <plural> [singular]` | new page from `example-page` |
| `pnpm changeset` · `pnpm version-packages` | record a change / bump version + CHANGELOG |

## Structure

```
src/
├── app/        providers, router setup, env, styles, role names
├── routes/     file-based routes; each page owns its components, services, queries,
│               schemas, types, tests (folders prefixed "-" are not routes)
├── mocks/      MSW handlers (dev/test only, removable)
└── shared/
    ├── lib/        http (client, refresh, normalizers), tokens, user, access, guards
    ├── i18n/       translations + useT (removable)
    ├── components/ ui (shadcn), data-table, layout, feedback, access
    └── testing/
```

Rules: server state lives in TanStack Query, shareable state (filters, paging, sort) in URL search
params, form state in React Hook Form, the rest in `useState`. A module moves to `shared` only when two
real pages use it. A page never imports from another page.

## Connect a real backend

1. Set `VITE_API_MOCK=false`; set `VITE_API_URL` (or `VITE_API_PROXY_TARGET` to proxy `/api` in dev).
2. Adapt only `src/shared/lib/`: `http/api-config.ts` (auth endpoints), `http/normalize-pagination.ts`,
   `http/normalize-error.ts`, `user/normalize-user.ts` (user + role shape), `tokens/token-store.ts` (where the token lives).
3. Edit the page services under `src/routes/**/-services/` to the real endpoints and types.
4. Delete `src/mocks`, `public/mockServiceWorker.js`, and the `msw` dependency when done.

## Roles

`src/app/config/roles.ts` lists role names. A page declares who may open it in its route file
(`staticData.roles` + `beforeLoad: requireRole(...)`); the sidebar is generated from the same `staticData`.
Use `<RoleGate roles={[...]}>` to hide controls. This is UX only; the backend must enforce access.

## shadcn/ui

Components live in `src/shared/components/ui` (see `components.json` aliases; `rtl: true` so classes are logical).
Add them with the shadcn MCP server (`.mcp.json`) or `pnpm exec shadcn add <name>`. The registry imports `cn` from the
official `cn` package, so `clsx`/`tailwind-merge` are not needed. Home uses the `dashboard-01` block, auth pages use
`login-01`/`signup-01`; their demo content lives in the owning route (`routes/_dashboard/-home`, `routes/_auth/*`).

## Remove i18n

Delete `src/shared/i18n` and `src/app/providers/locale-provider.tsx`, drop it from `app-providers.tsx`,
remove `i18next`/`react-i18next`, and replace `useT` calls with plain text.

## Remove or add a page

Add: `pnpm gen:page orders`, edit services/types/translations, add a mock handler if you still use MSW.
Remove: delete `src/routes/_dashboard/<page>` and its `shared/i18n/locales/*/<page>.json`, then `pnpm typecheck`.
