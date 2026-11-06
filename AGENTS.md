# Rules for AI agents

These rules apply to every AI coding agent working in this template or in a project created from it
(Claude Code, Codex, Cursor, Copilot...). Read [README.md](README.md) for the philosophy, goals, commands and recipes;
this file is the rules. Follow them even when a shortcut is possible. If a rule blocks the task, or the user asks for
something that breaks a rule, stop and ask; do not work around it silently.

The rules have two layers:

- **Core rules** (everything until "Optional modules") apply to every project made from this template.
- **Optional modules** (i18n and RTL, roles, dashboard shell, mocks) apply only while the module is present.
  A project that removes a module (see its "Remove" line) also drops that module's rules from its own copy of this file.

Stack: React 19, Vite, TypeScript strict, TanStack Router/Query/Table v9, react-hook-form + zod 4,
Tailwind v4 + shadcn/ui radix-nova, Vitest, Playwright, Biome, Knip, Changesets.
Optional modules add: i18next (en/ar), MSW.

## Workflow for every task

1. **Understand.** Read only the files the task touches. Use this file to know where things live.
2. **Branch.** Work on a branch, never on `main`.
3. **Plan.** For anything larger than a one-line fix, state a one-line plan first. Ask one question at a time when the request is ambiguous.
4. **Change.** Make the smallest change that solves it, in the place this file says it belongs, matching the surrounding style.
5. **Verify.** Run the Definition of done. For UI, look at it in a browser.
6. **Record.** Add a changeset (`pnpm changeset`, or `pnpm changeset --empty` when nothing user-facing changed).
7. **Report.** List what you verified and what you assumed, separately, including the checks you did not run.
8. **Hand off.** Open a pull request only when asked. Never push, merge, force-push or rewrite history without explicit approval.

## Starting a new project from this template

When asked to start a project, follow the "Start a new project" checklist in README.md:
run `pnpm init:project <package-name> "<App name>" ["<Arabic name>"]` (renames the package, resets version and
`CHANGELOG.md`, sets the app name), replace the brand icon in `app-sidebar.tsx`, retune `tokens.css`/`layout.css`,
decide which optional modules to keep, set `roles.ts` if roles stay, then add pages with `pnpm gen:page`.
Delete the `-home` demo content and `example-page` only after the first real pages exist.
A project changes tokens and content, not structure.

## Folder structure (do not deviate)

```text
src/
├── main.tsx                      # entry: mock bootstrap, router, providers
├── routeTree.gen.ts              # generated, never edit
├── app/                          # app wiring only, no feature code
│   ├── config/    env.ts roles.ts
│   ├── providers/ app, query, theme, locale providers
│   ├── router/    router.tsx router-context.ts route-pending.tsx (+ StaticData typing)
│   └── styles/    globals.css tokens.css layout.css
├── routes/                       # file-based routes; pages own their code
│   ├── __root.tsx
│   ├── _auth/                    # centered auth layout (route.tsx)
│   │   ├── login/    index.tsx + -components -services -schemas
│   │   └── register/ index.tsx + -components -services -schemas -tests
│   └── _dashboard/               # sidebar-16 layout (route.tsx) + auth guard
│       ├── index.tsx + -home/    # reference home from shadcn dashboard-01: replace with the project's widgets
│       ├── forbidden.tsx
│       └── example-page/         # reference page: copy it with `pnpm gen:page`
│           ├── index.tsx  $itemId.tsx
│           └── -components -services -queries -schemas -types -tests
├── mocks/                        # MSW, dev/test only: browser.ts server.ts handlers/
└── shared/                       # only code used by 2+ pages
    ├── lib/                      # infrastructure, no UI
    │   ├── http/    http-client, auth-interceptor, refresh-token, api-config, normalize-*
    │   ├── tokens/  token-store (contract) + token-storage (implementations)
    │   ├── user/    current-user query, normalize-user, logout, use-complete-sign-in, types
    │   ├── access/  has-role
    │   ├── guards/  require-authenticated, redirect-if-authenticated, require-role
    │   └── query/   query-client
    ├── i18n/                     # removable: use-t, use-locale, format, i18n, locale-config, locales/{en,ar}/<namespace>.json
    ├── components/
    │   ├── ui/                   # shadcn, generated
    │   ├── data-table/           # TanStack Table v9 wrapper (server-side paging/sorting)
    │   ├── layout/               # app-sidebar, site-header, nav-*, dashboard-layout, main-scroll, switchers
    │   ├── feedback/             # not-found, error-view, empty-state
    │   └── access/               # role-gate
    ├── hooks/                    # use-mobile (shadcn)
    └── testing/                  # setup.ts, render.tsx
```

Outside `src/`: `scripts/` (`gen-page.ts`, `init-project.ts`), `e2e/` (Playwright), `.changeset/`, `.github/workflows/` (CI, changeset check, release),
`public/` (MSW worker), `README.md`, `AGENTS.md`, `CLAUDE.md`, `CHANGELOG.md` (generated, never edit by hand).

Where things go:

| Need | Place |
|---|---|
| New page or route | `src/routes/_dashboard/<page>/` via `pnpm gen:page` (public pages under `_auth`) |
| Endpoint call, query, mutation, schema, type, test of one page | that page's `-services/-queries/-schemas/-types/-tests` |
| Backend shape or auth change | `src/shared/lib/` only |
| Reusable UI used by 2+ pages | `src/shared/components/<group>/` |
| Base UI component | shadcn into `src/shared/components/ui` |
| Translation text (i18n module) | `src/shared/i18n/locales/{en,ar}/<namespace>.json` |
| Mock endpoint (mocks module) | `src/mocks/handlers/` |
| Spacing, colors | `src/app/styles/layout.css`, `tokens.css` |

Forbidden: new top-level folders under `src/`; global `api/`, `services/`, `store/`, `types/`, `utils/`, `helpers/` or `constants/` folders;
page code inside `shared/`; feature code inside `app/`; domain types in `shared/`; components inside `lib/`; files under `routes/` without the `-` prefix unless they are real routes.
If a rule blocks a task, stop and ask instead of inventing a new location. Keep this tree in sync when you add a folder (and tell the user).

## Core architecture rules

- **Page ownership.** A page lives in `src/routes/<layout>/<page>/` and owns `-components/ -services/ -queries/ -schemas/ -types/ -tests/`.
  Folders and files prefixed with `-` are not routes. A page never imports from another page.
- **Shared admission.** Move code to `src/shared` only when two real pages use it, it has no page knowledge, and one clear name.
  No `helpers.ts` / `utils.ts` dumping grounds.
- **State owners, one each.** Server data: TanStack Query. Filters, paging, sorting: router search params (zod schema in the page).
  Forms: react-hook-form. Everything else: `useState`/`useReducer`. Never add Redux, Zustand, MobX, another UI library or another router.
- **Services = transport only.** `-services/*` call `httpClient` and return typed data: no hooks, no toasts, no navigation, no own axios instance.
  Queries use `queryOptions` + a key factory; writes are mutations that invalidate through the page key factory.
- **Backend adaptation lives only in `src/shared/lib/`:** `http/api-config.ts`, `normalize-pagination.ts`, `normalize-error.ts`,
  `user/normalize-user.ts`, `tokens/token-store.ts`. Do not reshape backend data inside pages.
- **Errors.** Never show raw backend messages. Use `errorMessageKey(error)` and show a project-owned message for it.
- **New page:** `pnpm gen:page <plural> [singular]`, then edit services/types/translations and add an MSW handler if mocks stay. Do not copy folders by hand.

## Core UI rules

- **shadcn only.** Add components with the shadcn MCP (`.mcp.json`) or `pnpm exec shadcn add <name>`; they land in `src/shared/components/ui`.
  Do not hand-write base UI components or add another component library. Treat `ui/` as vendor code (excluded from Biome); customize by wrapping.
  The registry imports `cn` from the `cn` package; keep it.
- **Spacing comes from tokens** in `src/app/styles/layout.css` (`--page-padding-x/y`, `--page-gap`, `page-container`, `page-inset-x`).
  Do not hardcode page padding or section gaps in components.
- **Colors** only from theme tokens in `src/app/styles/tokens.css` (`bg-background`, `text-muted-foreground`...). No raw hex or palette colors.
- Every list, form and page must handle loading, empty, error and denied states, in both light and dark theme.

## Optional modules

Each module is on by default. Keep it, or remove it with the "Remove" steps, and then delete its section here.

### Module: i18n and RTL (`src/shared/i18n`, `locale-provider.tsx`)

- **RTL.** Use logical classes (`ms-/me-/ps-/pe-/start/end/text-start`), never `ml-/mr-/pl-/pr-/left-/right-/text-left`.
  Directional icons get `rtl:rotate-180`. Latin text (emails, ids, code) inside Arabic UI goes in `<bdi dir="ltr">`; never mix them in one string.
  Radix `side`/`align` props do not flip in RTL: when a popover, tooltip or menu opens toward a side, compute it from `useLocale().dir`.
- **No visible text in components.** Every string is a translation key in `src/shared/i18n/locales/{en,ar}/<namespace>.json`; add both languages together.
  Components use `useT`, never `react-i18next` directly. Zod messages are `namespace:key` strings resolved by the form.
  Format numbers, dates and currency through `useFormat`, not `toLocaleString` with a fixed locale.
- **Verify** UI in `en` and `ar` (set `localStorage.locale`).
- **Remove:** delete `src/shared/i18n` and `src/app/providers/locale-provider.tsx`, drop the provider from `app-providers.tsx`,
  remove `i18next`/`react-i18next`, replace `useT` calls with plain text, and delete the locale switcher. Then the RTL and text rules above no longer apply.

### Module: roles (`src/app/config/roles.ts`, `shared/lib/access`, `shared/lib/guards/require-role.ts`, `RoleGate`)

- Role names only in `src/app/config/roles.ts`. A page declares who may open it in its route file
  (`staticData.roles` + `beforeLoad: requireRole(...)`). `RoleGate` is UX only, the backend stays authoritative.
  Do not hardcode role strings elsewhere.
- **Remove:** delete `roles.ts`, `shared/lib/access`, `require-role.ts`, `role-gate.tsx`, `forbidden.tsx`, and the `roles` field from
  `StaticData` and `normalize-user.ts`; remove `staticData.roles` and `requireRole` from pages.

### Module: dashboard shell (`routes/_dashboard/route.tsx`, `shared/components/layout`)

Follows the shadcn `sidebar-16` structure; do not change it without being asked.

- **App shell.** The window never scrolls. Only the `SidebarInset` (`#main-content`, see `layout/main-scroll.ts`) scrolls,
  so the header and the fixed sidebar never drift from the page. Do not add `h-screen`/`overflow` scroll containers to pages,
  and do not make the window scroll again. `sticky` elements inside a page stick relative to `#main-content`.
- **Scroll reset and restore** are handled by the router (`scrollToTopSelectors` + `data-scroll-restoration-id`); do not scroll manually on navigation.
- **Sidebar.** `collapsible="icon"`: collapsed shows icons with tooltips and its state persists in the `sidebar_state` cookie.
  Navigation is generated from each route's `staticData.nav` (`labelKey`, `icon`, `order`) (filtered by `staticData.roles` when the roles module is kept);
  never hardcode nav items. The active item uses `isNavActive` (path-segment match). Links close the mobile sheet on navigate.
- **Brand.** The brand mark lives in `SidebarHeader` in `app-sidebar.tsx`; projects replace the icon, not the structure.
- **Header.** Page title comes from the deepest route's `staticData.titleKey` or `nav.labelKey`; header actions (locale, theme) stay at the end.
- **Remove:** replace `routes/_dashboard/route.tsx` with the project's own layout and delete `shared/components/layout` and `ui/sidebar.tsx`.

### Module: mocks (`src/mocks`, `public/mockServiceWorker.js`, `VITE_API_MOCK`)

- Only MSW in `src/mocks`. No axios adapters, no mock flags in components. Mock credentials stay in mock files and the login hint.
- **Remove:** delete `src/mocks`, `public/mockServiceWorker.js`, the mock bootstrap in `main.tsx`, the login hint, `VITE_API_MOCK` and the `msw` dependency.

## Generated or protected files

Never edit by hand: `src/routeTree.gen.ts` (run `pnpm typecheck`), `pnpm-lock.yaml`, `public/mockServiceWorker.js`, `CHANGELOG.md`
(written by Changesets; only `pnpm init:project` resets it), and `src/shared/components/ui/*` (shadcn vendor code; wrap it instead).
Never put secrets in files; `.env` holds only the variables listed in `.env.example` (report key names, never values).

## Changesets and pull requests

- Every pull request carries exactly the changesets for its changes: `pnpm changeset` (patch/minor/major plus one user-facing line).
  A PR with nothing user-facing (CI, tooling, refactor, docs) uses `pnpm changeset --empty`. The `Changeset` workflow fails a PR without one.
- Bump guide: **patch** = fix, **minor** = new feature or visible UI change, **major** = breaking change to structure, rules or adapters.
- Merging to `main` makes the `Release` workflow open a **Version Packages** PR (version bump + `CHANGELOG.md`). Do not bump
  `package.json` versions or edit `CHANGELOG.md` yourself.

## Definition of done

Run from the repo root and report each result separately, including what you did **not** run:

```bash
pnpm typecheck && pnpm lint && pnpm test && VITE_API_MOCK=true pnpm build && pnpm knip && pnpm size
pnpm e2e        # Playwright, desktop + mobile
```

A UI change is verified only after looking at it in the browser (desktop and mobile, light and dark, plus `en` and `ar`/RTL while the i18n module is kept) and saying which of those you checked.
Add or update a unit test for every new schema, service, guard or pure function. Every pull request needs a changeset (see above).

## Working rules

- Do not add a dependency, abstraction layer or file without a concrete need in the current task; say why when you do.
- Do not "fix" unrelated code while changing something. Mention it instead.
- Keep changes small and match the surrounding style (Biome formats; run `pnpm lint:fix`).
- Tell the user what was verified versus assumed. Never claim a check passed without running it.
- Ask before deleting files or folders, adding a dependency, or changing a rule in this file.
- Git: work on a branch, never on `main`; do not push, merge or rewrite history without explicit approval.

## Never

- Add another UI library, state store, router, HTTP client or CSS approach.
- Hardcode colors, spacing or nav items; hardcode text or role names while those modules are kept.
- Use physical direction classes (`ml-`, `pr-`, `left-`, `text-right`...) while the RTL module is kept.
- Reshape backend data inside a page, or show a raw backend error.
- Import from another page, or put page code in `shared/` or feature code in `app/`.
- Write secrets into any file, or echo `.env` values.
- Edit generated files, or bypass a failing check instead of fixing it.
