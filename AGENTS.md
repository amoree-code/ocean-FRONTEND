# Rules for AI agents

These rules apply to every AI coding agent working in this template or in a project created from it
(Claude Code, Codex, Cursor, Copilot...). Read [README.md](README.md) for the philosophy, goals, commands and recipes;
this file is the rules. Follow them even when a shortcut is possible. If a rule blocks the task, or the user asks for
something that breaks a rule, stop and ask; do not work around it silently.

The template is deliberately neutral. It ships no authentication, no roles, no mock backend and no
tests (it does ship English and Arabic through i18next): every project has its own requirements for those, and adds them when it needs them (see "Adding what the template leaves out").

Stack: React 19, Vite, TypeScript strict, TanStack Router/Query/Table v9, react-hook-form + zod 4,
Tailwind v4 + shadcn/ui radix-nova, i18next, axios, Playwright (config only), Biome, Knip, Changesets.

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
rename the package and reset the version and `CHANGELOG.md`, set `VITE_APP_NAME` (default in `src/app/config/env.ts`) and the title in `index.html`,
replace the brand icon in `app-sidebar.tsx`, retune `tokens.css`/`layout.css`, then add pages by copying `example-page`.
Delete the `-home` demo content and `example-page` only after the first real pages exist.
A project changes tokens and content, not structure.

## Folder structure (do not deviate)

```text
src/
├── main.tsx                      # entry: query client, router, providers
├── routeTree.gen.ts              # generated, never edit
├── app/                          # app wiring only, no feature code
│   ├── config/    env.ts (env variables and their defaults)
│   ├── providers/ app, query, theme, locale providers (locale-provider.tsx also exports useLocale)
│   ├── router/    router.tsx router-context.ts route-pending.tsx (+ StaticData typing)
│   └── styles/    globals.css tokens.css layout.css
├── routes/                       # file-based routes; pages own their code
│   ├── __root.tsx
│   └── _dashboard/               # sidebar-16 layout (route.tsx)
│       ├── index.tsx + -home/    # reference home from shadcn dashboard-01: replace with the project's widgets
│       └── example-page/         # reference page: copy it for a new page
│           ├── index.tsx  $itemId.tsx
│           └── -components -services -queries -schemas -types
└── shared/                       # only code used by 2+ pages
    ├── lib/                      # infrastructure, no UI
    │   ├── http/    http-client.ts (axios setup), error.ts (getErrorMessage)
    │   └── locales/ en.json, ar.json (all translations, errors included)
    ├── components/
    │   ├── ui/                   # shadcn, generated
    │   ├── data-table/           # TanStack Table v9 wrapper (server-side paging/sorting)
    │   ├── layout/               # app-sidebar, site-header, nav-main, nav-user, dashboard-layout, main-scroll, theme-toggle
    │   └── feedback/             # not-found, error-view, empty-state
    └── hooks/                    # use-mobile (shadcn)
```

Outside `src/`: `playwright.config.ts`, `.changeset/`, `.github/workflows/` (CI, changeset check, release),
`README.md`, `AGENTS.md`, `CLAUDE.md`, `CHANGELOG.md` (generated, never edit by hand).

Where things go:

| Need | Place |
|---|---|
| New page or route | `src/routes/_dashboard/<page>/`, copied from `example-page` |
| Endpoint call, query, mutation, schema, type of one page | that page's `-services/-queries/-schemas/-types` |
| Backend shape or error change | `src/shared/lib/http/` only |
| Reusable UI used by 2+ pages | `src/shared/components/<group>/` |
| Base UI component | shadcn into `src/shared/components/ui` |
| App name, API URL, other env variables and their defaults | `src/app/config/env.ts` (+ `.env.example`) |
| Spacing, colors | `src/app/styles/layout.css`, `tokens.css` |

Forbidden: new top-level folders under `src/`; global `api/`, `services/`, `store/`, `types/`, `utils/`, `helpers/` or `constants/` folders;
page code inside `shared/`; feature code inside `app/`; domain types in `shared/`; components inside `lib/`; files under `routes/` without the `-` prefix unless they are real routes.
If a rule blocks a task, stop and ask instead of inventing a new location. Keep this tree in sync when you add a folder (and tell the user).

## Architecture rules

- **Page ownership.** A page lives in `src/routes/<layout>/<page>/` and owns `-components/ -services/ -queries/ -schemas/ -types/`.
  Folders and files prefixed with `-` are not routes. A page never imports from another page.
- **Shared admission.** Move code to `src/shared` only when two real pages use it, it has no page knowledge, and one clear name.
  No `helpers.ts` / `utils.ts` dumping grounds.
- **State owners, one each.** Server data: TanStack Query. Filters, paging, sorting: router search params (zod schema in the page).
  Forms: react-hook-form. Everything else: `useState`/`useReducer`. Never add Redux, Zustand, MobX, another UI library or another router.
- **Services = transport only.** `-services/*` call `httpClient` and return typed data: no hooks, no toasts, no navigation, no own axios instance.
  Queries use `queryOptions` + a key factory; writes are mutations that invalidate through the page key factory.
- **Backend adaptation lives only in `src/shared/lib/http/`:** `http-client.ts` (base URL, timeout, headers) and `error.ts` (which message a failure gets).
  Do not reshape backend data inside pages.
- **Languages and text.** English and Arabic ship through i18next, set up inside `LocaleProvider` (`app/providers/locale-provider.tsx`) with the texts in
  `shared/lib/locales/{en,ar}.json`. Components read text with `const { t } = useLocale()` and `t('common.next')`; **no visible text is hardcoded** and every key is added to both files together.
  Keys are type-checked against `en.json` (English is the source of truth); route `nav.label` / `title` are keys too.
- **One hook:** `useLocale()` returns `{ t, locale, dir, setLocale }`; there is no separate translation hook. Language and direction come from it. `setLocale('ar')` switches everything at once
  (`<html lang dir>`, Radix, every `t` text), is saved in `localStorage`, and ignores an unsupported tag. The first language is the saved one, else English.
  The `LocaleSwitcher` in the header calls it. To add a language: a new `locales/<code>.json`, then list it in `languages` and `resources` in the provider and in the switcher.
  Format numbers and dates with `toLocaleString(locale)` / `Intl`, not a fixed locale.
- The `-home` demo content (shadcn dashboard-01) is still plain English: translate it when a project keeps it.

## HTTP errors

Two files in `src/shared/lib/http/`, nothing else:

1. `http-client.ts` is the axios setup (`httpClient`): base URL, timeout, and where a request interceptor for auth would go.
2. `error.ts` is the handler: `getErrorMessage(error)` returns the message users read, and the wording lives in `shared/lib/locales/*.json` under `errors` (both languages).
   **Never show raw backend messages**; always go through `getErrorMessage`.

Where the message is shown: **in the `catch` that handles the error** (a form, a button, a mutation's `onError`) and in the route's `ErrorView` for a failed page load.
Nothing shows errors globally, so each place calls `getErrorMessage(error)` once. Auth-shaped errors (401, 403) get project rules where the project decides (for example the `QueryClient` in `main.tsx`).

## UI rules

- **shadcn only.** Add components with the shadcn MCP (`.mcp.json`) or `pnpm exec shadcn add <name>`; they land in `src/shared/components/ui`.
  Do not hand-write base UI components or add another component library. Treat `ui/` as vendor code (excluded from Biome); customize by wrapping.
  The registry imports `cn` from the `cn` package; keep it. Never run `shadcn add` for a block (such as `dashboard-01`) into the repo: it writes files outside the folder structure above.
- **Spacing comes from tokens** in `src/app/styles/layout.css` (`--page-padding-x/y`, `--page-gap`, `page-container`, `page-inset-x`).
  Do not hardcode page padding or section gaps in components.
- **Colors** only from theme tokens in `src/app/styles/tokens.css` (`bg-background`, `text-muted-foreground`...). No raw hex or palette colors.
- Use logical classes (`ms-/me-/ps-/pe-/start/end/text-start`), never `ml-/mr-/pl-/pr-/left-/right-/text-left`, and `rtl:rotate-180` on directional icons, so RTL (`setLocale('ar')`) works.
  Radix `side`/`align` props do not flip: compute them from `useLocale().dir`.
- Every list, form and page must handle loading, empty, error and denied states, in both light and dark theme.

## Optional module: dashboard shell (`routes/_dashboard/route.tsx`, `shared/components/layout`)

Follows the shadcn `sidebar-16` structure; do not change it without being asked.

- **App shell.** The window never scrolls. Only the `SidebarInset` (`#main-content`, see `layout/main-scroll.ts`) scrolls,
  so the header and the fixed sidebar never drift from the page. Do not add `h-screen`/`overflow` scroll containers to pages,
  and do not make the window scroll again. `sticky` elements inside a page stick relative to `#main-content`.
- **Scroll reset and restore** are handled by the router (`scrollToTopSelectors` + `data-scroll-restoration-id`); do not scroll manually on navigation.
- **Sidebar.** `collapsible="icon"`: collapsed shows icons with tooltips and its state persists in the `sidebar_state` cookie.
  Navigation is generated from each route's `staticData.nav` (`label`, `icon`, `order`); never hardcode nav items.
  The active item uses `isNavActive` (path-segment match). Links close the mobile sheet on navigate.
- **Brand.** The brand mark lives in `SidebarHeader` in `app-sidebar.tsx`; projects replace the icon, not the structure.
- **User widget.** `SidebarFooter` shows `NavUser` (avatar, name, email) when `DashboardLayout` gets a `user`; `routes/_dashboard/route.tsx` passes a placeholder until the project has real auth.
- **Header.** Page title comes from the deepest route's `staticData.title` or `nav.label`; header actions (theme) stay at the end.
- **Remove:** replace `routes/_dashboard/route.tsx` with the project's own layout and delete `shared/components/layout` and `ui/sidebar.tsx`.

## Adding what the template leaves out

The template has no auth, roles or mocks. When a project needs one, add it in the place that already exists for it, and add its rules to this file:

- **Authentication:** token storage and a request interceptor in `src/shared/lib/http/` (or a new `src/shared/lib/auth/`), the 401 reaction in `main.tsx`,
  a guard in the layout route's `beforeLoad`, login pages under a new `routes/_auth/` layout.
- **More languages:** see "Languages and text" above.
- **Mock backend:** MSW in a removable `src/mocks/` folder, never mock flags inside components.

## Generated or protected files

Never edit by hand: `src/routeTree.gen.ts` (run `pnpm typecheck`), `pnpm-lock.yaml`, `CHANGELOG.md`
(written by Changesets), and `src/shared/components/ui/*` (shadcn vendor code; wrap it instead).
Never put secrets in files; `.env` holds only the variables listed in `.env.example` (report key names, never values).

## Changesets and pull requests

- Every pull request carries exactly the changesets for its changes: `pnpm changeset` (patch/minor/major plus one user-facing line).
  A PR with nothing user-facing (CI, tooling, refactor, docs) uses `pnpm changeset --empty`. The `Changeset` workflow fails a PR without one.
- Bump guide: **patch** = fix, **minor** = new feature or visible UI change, **major** = breaking change to structure, rules or adapters.
- Merging to `main` makes the `Release` workflow open a **Version Packages** PR (`pnpm version-packages`: it bumps the version in `package.json` and writes `CHANGELOG.md`).
  Do not bump `package.json` versions or edit `CHANGELOG.md` yourself unless the owner asks you to apply the changesets locally.

## Definition of done

Run from the repo root and report each result separately, including what you did **not** run:

```bash
pnpm typecheck && pnpm lint && pnpm build && pnpm knip && pnpm size
```

**Tests are temporary.** The template keeps `playwright.config.ts` and `pnpm e2e` but no test files. To verify a change, write specs in `e2e/`
(stub the API with `page.route`), run `pnpm e2e`, then **delete the specs** (and `test-results/`) before you commit. Do not commit test files.
A UI change is verified only after looking at it in the browser (desktop and mobile, light and dark) and saying which of those you checked.
Every pull request needs a changeset (see above).

## Working rules

- Do not add a dependency, abstraction layer or file without a concrete need in the current task; say why when you do.
- Do not "fix" unrelated code while changing something. Mention it instead.
- Keep changes small and match the surrounding style (Biome formats; run `pnpm lint:fix`).
- Tell the user what was verified versus assumed. Never claim a check passed without running it.
- Ask before deleting files or folders, adding a dependency, or changing a rule in this file.
- Git: work on a branch, never on `main`; do not push, merge or rewrite history without explicit approval.

## Never

- Add another UI library, state store, router, HTTP client or CSS approach.
- Hardcode colors, spacing or nav items.
- Use physical direction classes (`ml-`, `pr-`, `left-`, `text-right`...).
- Reshape backend data inside a page, show a raw backend error, or toast an error a page already shows itself.
- Import from another page, or put page code in `shared/` or feature code in `app/`.
- Write secrets into any file, or echo `.env` values.
- Edit generated files, or bypass a failing check instead of fixing it.
- Commit test files.
