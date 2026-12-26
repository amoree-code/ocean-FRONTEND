# Rules for AI agents

These rules apply to every AI coding agent working in this template or in a project created from it
(Claude Code, Codex, Cursor, Copilot...). Read [README.md](README.md) for the philosophy, goals, commands and recipes;
this file is the rules. Follow them even when a shortcut is possible. If a rule blocks the task, or the user asks for
something that breaks a rule, stop and ask; do not work around it silently.

The template is deliberately neutral. It ships no authentication (the login page is only a look), no roles, no WebSocket, no mock backend and
no tests: every project has its own requirements for those, and adds them when it needs them (see "Adding what the template leaves out").

Stack: React 19, Vite, TypeScript strict, TanStack Router/Query/Table v9, react-hook-form + zod 4,
Tailwind v4 + shadcn/ui radix-nova, axios, i18next, Playwright (config only), Biome, Changesets.

## Workflow for every task

1. **Understand.** Read only the files the task touches. Use this file to know where things live.
2. **Branch.** Start from `development` (`feat/…`, `fix/…`, `chore/…`). Never work on `main`.
3. **Plan.** For anything larger than a one-line fix, state a one-line plan first. Ask one question at a time when the request is ambiguous.
4. **Change.** Make the smallest change that solves it, in the place this file says it belongs, matching the surrounding style.
5. **Verify.** Run the Definition of done. For UI, look at it in a browser.
6. **Record.** Add a changeset (`pnpm changeset`, or `pnpm changeset --empty` when nothing user-facing changed).
7. **Report.** List what you verified and what you assumed, separately, including the checks you did not run.
8. **Hand off.** Open a pull request, into `development`, only when asked. Never push, merge, force-push or rewrite history without explicit approval.

## Starting a new project from this template

When asked to start a project, follow "Start a new project from this template" in README.md, commands first:
create the copy and its `development` branch, rename the package, set the version to `0.0.0`, delete `CHANGELOG.md`, settle the license, set `VITE_APP_NAME` (default in `src/env.ts`) and the title in `index.html`,
replace the brand icon in `components/sidebar/AppSidebar.tsx`, `routes/_auth/route.tsx` and `public/favicon.svg`, retune `tokens.css`/`layout.css`, then add features under `routes/_dashboard/<feature>/`.
Copy the shape of `routes/_dashboard/example/`, then delete the demo parts (see "Removing the demo parts") once the first real pages exist.
A project changes tokens and content, not structure.

## Folder structure (do not deviate)

```text
src/
├── main.tsx                      # entry: query client, router, providers
├── env.ts                        # env variables and their defaults (zod-validated)
├── styles.css                    # entry stylesheet + the shadcn theme
├── routeTree.gen.ts              # generated, never edit
├── lib/            axios.ts (the instance), query.ts (the query client, ALL query keys), pagination.ts (baseQuery, Paginated<T>),
│                   i18n.ts (the languages, the i18next setup), use-mobile.ts (shadcn's hook)
├── locales/        en.json ar.json (one flat file per language)
├── provider/       root-provider.tsx, locale-provider.tsx (exports useLocale), query, theme
├── styles/         tokens.css (project colours), layout.css (spacing, sizes)
├── components/
│   ├── ui/                       # shadcn, generated (vendor: excluded from Biome)
│   ├── common/                   # AppState (EmptyState, ErrorState, PageError, PageNotFound), AppSkeleton, AppPagination, AppToaster
│   │                             # DataTable tableFeatures tableTypes FilterBar PageHeader StatusBadge
│   ├── sidebar/                  # AppSidebar, NavMain, NavUser, sidebarData.ts (the nav)
│   └── SiteHeader.tsx LangSwitcher.tsx ThemeToggle.tsx
├── shared/
│   └── handlers/                 # the two ways an error is shown
│       ├── validationError.ts    # the form refused it: text under the field
│       └── backendError.ts       # the backend refused it: a toast
└── routes/                       # file-based routes
    ├── __root.tsx
    ├── _auth/
    │   ├── route.tsx             # the signed-out page around the form
    │   └── login/                # /login: shadcn login-03, the look only (removable)
    └── _dashboard/
        ├── route.tsx             # the sidebar shell
        ├── index.tsx + -home/    # demo home (removable)
        └── <feature>/            # `example/` is the reference (removable)
            ├── index.tsx         # THE route: validateSearch, useQuery, composes the pieces below
            ├── -components/      # only what two leaves of this feature share
            │                     # (`example/-data.ts` stands in for a backend; a real feature has no such file)
            ├── CRUD/
            │   ├── -list/        # index.tsx services.ts schema.ts type.ts helpers.ts
            │   │                 # -components/{-filter/index.tsx, RowActions.tsx}
            │   └── -created/     # index.tsx schema.ts services.ts
            ├── ACTIONS/
            │   └── -PascalVerb/  # index.tsx schema.ts services.ts: one folder per action
            └── $param/           # a page of one row, with the same shape inside
```

Outside `src/`: `public/` (files served as they are, such as `favicon.svg`), `playwright.config.ts`, `.changeset/`, `.github/workflows/`,
`README.md`, `AGENTS.md`, `CLAUDE.md`, `CHANGELOG.md` (generated, never edit by hand).

Where things go:

| Need | Place |
|---|---|
| New page | `src/routes/_dashboard/<feature>/` (`index.tsx` + `CRUD/` + `ACTIONS/`) |
| A list, its filters, its type | that feature's `CRUD/-list/` |
| A create form | that feature's `CRUD/-created/` |
| Any other operation on a row | a new `ACTIONS/-PascalVerb/` folder, plus one line in `RowActions.tsx` |
| A query key | `keysQuery` in `src/lib/query.ts`, never an inline string |
| A sidebar entry | `src/components/sidebar/sidebarData.ts` |
| A text | a key in every file of `src/locales/` |
| An option list two features need | `src/lib/<name>.ts` |
| Backend shape or error change | `src/lib/axios.ts`, `src/shared/handlers/backendError.ts`, `src/lib/pagination.ts` |
| Reusable UI used by 2+ features | `src/components/common/` |
| Base UI component | shadcn into `src/components/ui` |
| A signed-out page | `src/routes/_auth/<page>/`, with its form in `-components/` |
| A size that is not on the Tailwind scale | a token in `src/styles/layout.css` |
| App name, API URL, other env variables | `src/env.ts` (+ `.env.example`) |
| Theme · extra colours · spacing | `src/styles.css` · `src/styles/tokens.css` · `src/styles/layout.css` |

Forbidden: other top-level folders under `src/`; `store/`, `utils/` or `constants/` folders; feature code inside
`shared/`, `lib/` or `components/common/`; anything but error handlers inside `shared/`; components inside `lib/`; files under `routes/` without the `-` prefix unless they are
real routes (`CRUD/` and `ACTIONS/` are the two deliberate exceptions and contain no route files).
If a rule blocks a task, stop and ask instead of inventing a new location. Keep this tree in sync when you add a folder (and tell the user).

## Architecture rules

- **Feature ownership.** A feature owns everything it needs. Its `index.tsx` is the only route: it validates the search
  params, runs the list query and composes the filter, the create form and the list. Features never import each other's folders.
- **Every CRUD and ACTIONS leaf is self-contained:** its own `index.tsx`, `services.ts` and `schema.ts`, even when two leaves
  call the same endpoint. An action renders its own dialog and form; never factor two actions into one shared dialog.
  A leaf imports the feature's shapes from `CRUD/-list/type.ts`, which also holds the feature's action contract.
- **Query keys** come from `keysQuery`: `[keysQuery.ListX, params]` for the list, and a mutation invalidates `[keysQuery.ListX]`.
- **`useQuery` and `useMutation` are written inline** where they are used: no `queryOptions` factories, no route loaders.
  A list renders `TableSkeleton`, `ErrorState` (with the query's `refetch` as `onRetry`) or its empty text from `isLoading`, `isError` or an empty array,
  inside the page, so the header and filters never jump. A paged list uses `keepPreviousData` and dims while it refetches.
- **Row actions.** Each `ACTIONS/` folder exports one action object (id, icon, `labelKey`, `Component`); `RowActions.tsx` lists them and renders
  the open one outside the menu. An action gets the row and `onClose`, nothing else.
- **Tables** go through `DataTable` with columns from `createColumns<T>()`. Paging and sorting are the server's; register a table feature in `tableFeatures.ts` only when it is used.
- **Services are plain async functions** on the shared axios instance: no hooks, no toasts, no navigation, no own instance.
- **Backend shapes** keep the backend's field names. A different envelope is adapted in `lib/pagination.ts` and `lib/axios.ts`, never inside a feature.
- **Environment variables** are read from `env` (`src/env.ts`), never from `import.meta.env` (the devtools switch in `__root.tsx` is the one exception); a new one is added there and to `.env.example`.
- **Search params own the filters.** `CRUD/-list/schema.ts` extends `baseQuery` and is passed to `validateSearch` as it is
  (zod 4 needs no adapter). A new filter resets to page 1; the page size survives.
- **State owners, one each.** Server data: TanStack Query. Filters and paging: search params. Forms: react-hook-form + zod.
  Everything else: `useState`/`useReducer`. Never add Redux, Zustand, MobX, another UI library or another router.
- **File names.** Components are `PascalCase.tsx` with named exports; logic is `camelCase.ts`; a leaf's files are exactly
  `index.tsx`, `schema.ts`, `services.ts`, `type.ts`, `helpers.ts`.
- **Exports and imports.** Named exports only (config files excepted). Import across folders with `@/`, inside a feature with relative paths.
- **TypeScript** is strict, with unchecked index access on: no `any`, no `@ts-ignore`, no `!` to silence a possible `undefined`. Derive form and filter types with `z.infer`.
- **Forms** use `useValidatedForm(schema, defaultValues)` (react-hook-form + zod), with one `Field` per input (`FieldLabel`, the input with its placeholder, `FieldError`), `noValidate` on the form and `aria-invalid` on the input.
  A schema whose messages the user reads is a factory that takes `t`: `createExampleSchema(t)`. Buttons are disabled while the request runs, and closing a dialog resets its form.
- **Comments** say why, not what. Keep them short, and update them with the code they describe.

## Language and text

- **Every user-facing text is a key**, translated with `useLocale().t(key)`. No text in components (the demo `-home/` is the one exception).
  Never import `i18next` in a component: `LocaleProvider` wraps it, so a project can move to Tolgee or a CDN by changing `lib/i18n.ts` and the provider only.
- Keys are flat and dot-separated by feature: `example.create.title`. A key missing from any language is a type error, and so is a typo in `t('...')`.
- A new key is written in every language in the same change, in natural Arabic, not word for word. Parameters are `{{name}}`.
- Email, phone, code and URL inputs are `dir="ltr"` in every language.
- `useLocale()` returns `{ lang, dir, locale, setLang, t }`. Format numbers and dates with `toLocaleString(locale)` / `Intl`.
- **Add a language:** in `lib/i18n.ts`, one line in `LANGS` and the import of its file in `src/locales/`.

## Errors: two handlers

| What failed | Shown as | Handler |
|---|---|---|
| **Validation**: the form's schema refused it, nothing was sent | text under the field (`FieldError`) | `useValidatedForm` in `shared/handlers/validationError.ts` |
| **Backend**: any failed request, or no answer | a toast | `handleBackendError` in `shared/handlers/backendError.ts` |

- **The backend handler is middleware.** `lib/query.ts` gives it to the query client, so it runs once for every failed query and mutation.
  Never write an `onError`, a `try/catch` or a `toast.error` for a request in a page, and always make requests through `useQuery` or `useMutation`.
- It maps the status to a general message key (`errors.network`, `errors.forbidden`...). **Never show raw backend messages.** A new status or error code is one line there.
- A list that could not load also shows `ErrorState`, a card with "Try again"; the toast says why. A form stays open and keeps what was typed.
- Only a temporary failure (no answer, 5xx) is retried by itself.

## UI rules

- **shadcn only.** Add components with the shadcn MCP (`.mcp.json`) or `pnpm exec shadcn add <name>`; they land in `src/components/ui`.
  Do not hand-write base UI components or add another component library. Treat `ui/` as vendor code (excluded from Biome); customize by wrapping, or style its `data-slot` in `layout.css`.
  Look for an official component before writing markup: a panel is a `Card`, an empty, error or not-found state comes from `AppState`, a form field is `Field`.
  The registry imports `cn` from the `cn` package; keep it. Never run `shadcn add` for a block (such as `dashboard-01`) into the repo: it writes files outside the folder structure above. Read it with `shadcn view <block>` and place its parts by hand, as `_auth/login/` does with `login-03`.
- **Spacing comes from tokens** in `src/styles/layout.css` (`--page-padding-x/y`, `--page-gap`, `page-container`, `page-inset-x`).
  Do not hardcode page padding or section gaps in components. No arbitrary values (`w-[150px]`) outside `ui/` and the demo `-home/`.
- **Fonts.** Latin text is Geist, Arabic is IBM Plex Sans Arabic, chosen per letter by the one `--font-sans` stack in `src/styles.css`. Letter spacing is off in Arabic (`layout.css`), because it breaks joined letters.
- **Colors** only from theme tokens in `src/styles.css` and `src/styles/tokens.css` (`bg-background`, `text-muted-foreground`...). No raw hex or palette colors.
- **One background.** Every page, signed in or out, sits on `bg-background`; panels on it are `bg-card`. Do not use `bg-muted` for a whole page.
- Use logical classes (`ms-/me-/ps-/pe-/start/end/text-start`), never `ml-/mr-/pl-/pr-/left-/right-/text-left`, and `rtl:rotate-180` on directional icons, so RTL (`setLang('ar')`) works.
  Radix `side` (left/right) does not flip: compute it from `useLocale().dir`. `align` (start/end) already flips; pass it as written.
- **Every list page filters through `FilterBar`**: a search box, a "Filters" sheet, Reset. The page keeps the draft; the URL holds the applied values.
- **Dialogs.** A dialog's form is `className="contents"`, so it takes the dialog's own gap and footer. Deleting, or anything that cannot be undone, asks first in an `AlertDialog` that names the record.
  Every `SelectContent` is `position="popper"`, or the list covers its field.
- **Dialog footers are slim**: `layout.css` sets their padding (`--dialog-footer-padding-y`) and keeps the buttons in one row; every footer button is `size="sm"`.
- **Toasts** go through `AppToaster`: top end corner, below the header. A page calls only `toast.success`; errors have their handler. A success toast says what changed (its own key) and on what (`description`: the record's name). Never pass `style` or `toastOptions` to the `Toaster`. **Status colours** go through `StatusBadge`.
- **Every field has a placeholder**, a translated key that says what to enter or choose (`example.placeholders.name`: "Enter a name"), on inputs, textareas, selects and search boxes.
  It never replaces the label. An example value that is not words, such as `m@example.com`, needs no key. The one exception is a control that always holds a value, such as the page size.
- **The hand cursor** is on every button, menu item and select item, set once in `layout.css`; do not add `cursor-pointer` in components.
- **Accessibility.** An icon-only button has a translated `aria-label`, every input has a visible label, and everything works with the keyboard. Colour is never the only sign of a state.
- Every list, form and page must handle loading, empty, error and denied states, in both light and dark theme.

## Dashboard shell (`routes/_dashboard/route.tsx`, `components/sidebar`)

Follows the shadcn `sidebar-16` structure; do not change it without being asked.

- **App shell.** The window never scrolls. Only the `SidebarInset` (`#main-content`) scrolls,
  so the header and the fixed sidebar never drift from the page. Do not add `h-screen`/`overflow` scroll containers to pages,
  and do not make the window scroll again. `sticky` elements inside a page stick relative to `#main-content`.
- **Scroll reset and restore** are handled by the router (`scrollToTopSelectors` + `data-scroll-restoration-id`); do not scroll manually on navigation.
- **Sidebar.** `collapsible="icon"`: collapsed shows icons with tooltips and its state persists in the `sidebar_state` cookie.
  `SidebarRail` toggles it from its edge. Groups, header and footer keep the official `p-2`, so icons do not move when it collapses.
  Navigation is `sidebarData.ts`: groups with an optional heading, one line per page, with the label's key.
  A row with `items` instead of `to` is a section that opens to show its pages: `{ label, icon, items: [{ to, label }] }`.
  `activeNavLink` picks the one active link (path-segment match, the most specific wins) for both the sidebar and the header title. Links close the mobile sheet on navigate.
- **Brand.** The brand mark lives in `SidebarHeader` in `AppSidebar.tsx`; projects replace the icon, not the structure.
- **User widget.** `SidebarFooter` shows `NavUser` (avatar, name, email) when `AppSidebar` gets a `user`; `routes/_dashboard/route.tsx` passes a placeholder until the project has real auth.
- **Signed-out pages** (`routes/_auth/route.tsx`) have no sidebar or header: the brand and one narrow column on the dashboard background.
  A form there that is not connected yet keeps `preventDefault`, or the browser puts the password in the URL.
- **Header.** The page title is the label of the sidebar entry the path belongs to; header actions (language, theme) stay at the end.

## Adding what the template leaves out

These depend on the project, so the template leaves their places empty. Add one where it belongs, and add its rules to this file:

| Need | Place |
|---|---|
| Sign-in, session | `lib/auth/` (token, refresh), interceptors in `lib/axios.ts` (one shared refresh on 401), a `use-self` hook beside it, a schema and service beside `routes/_auth/login/` (it ships as the look only), the guard in `_dashboard/route.tsx` `beforeLoad` |
| Roles, permissions | `lib/auth/permissions.ts`: one map, read by the guards, the sidebar and the row actions |
| WebSocket | `provider/ws-provider.tsx`, mounted in `root-provider.tsx`, its URL in `env.ts` |
| Mock backend | MSW in a removable `src/mocks/` folder, never mock flags inside components |

## Removing the demo parts

By hand, one at a time, then `pnpm lint:fix && pnpm typecheck`:

| Part | Delete | Then remove its lines |
|---|---|---|
| Example | `routes/_dashboard/example/` | its entry in `sidebarData.ts` and the icon only it imports, `ListExample` in `lib/query.ts`, `example.*` and `nav.example` in `locales/` |
| Demo home | `routes/_dashboard/-home/` | its imports in `routes/_dashboard/index.tsx`; `pnpm remove recharts vaul @dnd-kit/core @dnd-kit/modifiers @dnd-kit/sortable @dnd-kit/utilities`, and `chart`, `drawer`, `tabs`, `toggle-group`, `toggle`, `checkbox` in `components/ui/` when nothing else imports them |
| Login | `routes/_auth/` | `login.*` in `locales/` |

## Generated or protected files

Never edit by hand: `src/routeTree.gen.ts` (run `pnpm typecheck`), `pnpm-lock.yaml`, `CHANGELOG.md`
(written by Changesets), and `src/components/ui/*` (shadcn vendor code; wrap it instead).
Never put secrets in files; `.env` holds only the variables listed in `.env.example` (report key names, never values).

## Branches, changesets and releases

- Branch names: `feat/…`, `fix/…`, `chore/…`, `docs/…`, `refactor/…`. Commits follow the same words: `feat: add the invoices page`, one purpose per commit.
- **`development`** holds all the work; **`main`** holds released code. Feature branches open their pull request into `development`,
  and `development` opens one into `main` to release. The README has the picture.

- Every pull request carries exactly the changesets for its changes: `pnpm changeset` (patch/minor/major plus one user-facing line).
  A PR with nothing user-facing (CI, tooling, refactor, docs) uses `pnpm changeset --empty`. The `Changeset` workflow fails a PR without one.
- Bump guide: **patch** = fix, **minor** = new feature or visible UI change, **major** = breaking change to structure, rules or adapters.
- Merging to `main` makes the `Release` workflow open a **Version Packages** PR (`pnpm version-packages`: it bumps the version in `package.json` and writes `CHANGELOG.md`).
  Merging that one tags the version, publishes a GitHub release, and merges `main` back into `development`.
  Do not bump `package.json` versions or edit `CHANGELOG.md` yourself unless the owner asks you to apply the changesets locally.

## Definition of done

Run from the repo root and report each result separately, including what you did **not** run:

```bash
pnpm typecheck && pnpm lint && pnpm build && pnpm size
```

**Tests are temporary.** The template keeps `playwright.config.ts` and `pnpm e2e` but no test files. To verify a change, write specs in `e2e/`
(stub the API with `page.route`), run `pnpm e2e`, then **delete the specs** (and `test-results/`) before you commit. Do not commit test files.
A UI change is verified only after looking at it in the browser (desktop and mobile, light and dark) and saying which of those you checked.
Check Arabic (right to left) as well as English. Every pull request needs a changeset (see above).

## Working rules

- Do not add a dependency, abstraction layer or file without a concrete need in the current task; say why when you do.
- Do not "fix" unrelated code while changing something. Mention it instead.
- Keep changes small and match the surrounding style (Biome formats; run `pnpm lint:fix`).
- Tell the user what was verified versus assumed. Never claim a check passed without running it.
- Ask before deleting files or folders, adding a dependency, or changing a rule in this file.
- A change that makes a line in this file or in README.md wrong updates that line in the same commit.
- Never weaken or remove a check, a hook or a size limit to make a change pass.
- Git: work on a branch from `development`, never on `main`; do not push, merge or rewrite history without explicit approval.

## Never

- Add another UI library, state store, router, HTTP client or CSS approach.
- Hardcode colors, spacing or user-facing text.
- Read `import.meta.env` outside `src/env.ts`, or create a second axios instance.
- Use physical direction classes (`ml-`, `pr-`, `left-`, `text-right`...).
- Reshape backend data inside a feature, show a raw backend error, or handle a request's error in a page.
- Import from another feature, or put feature code in `shared/` or `components/common/`.
- Write secrets into any file, or echo `.env` values.
- Edit generated files, or bypass a failing check instead of fixing it.
- Commit test files.
