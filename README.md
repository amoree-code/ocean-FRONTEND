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
   files: `src/lib/axios.ts`, `src/lib/pagination.ts` and `src/shared/handlers/backendError.ts`.
   Switching backends means editing those files, not pages.
4. **A feature owns its code.** Its list and create form live in `CRUD/`, every other operation in its own `ACTIONS/` folder.
   Code moves to `shared/` only when two real features need it. Nothing gets dumped in `utils/`.
5. **Add what you need, when you need it.** Auth, roles, WebSocket and mocks are not built in; AGENTS.md says where each one goes.
   Text is translated with i18next behind one hook: `useLocale()` gives `t`, `lang`, `dir`, `locale` and `setLang()`.
6. **Every state is designed.** Loading, empty, error and denied states, in light and dark mode, on desktop
   and mobile. A screen isn't done until all of these work.
7. **Tokens, not magic numbers.** Spacing, colors and layout sizes come from design tokens, so a project gets its own look by changing tokens, not components.
8. **Delete freely.** Each demo part is one folder and a few lines; AGENTS.md ("Removing the demo parts") lists them.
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
| `pnpm run ci` | everything CI runs, in order |
| `pnpm changeset` | record a change (required on every pull request) |

## Start a new project from this template

Every project starts as its own repository, made from this one. With the [GitHub CLI](https://cli.github.com), change the first line and run the rest as it is:

```bash
NAME=my-app-dashboard
gh repo create "$NAME" --private --template amoree-code/ocean-FRONTEND --clone
cd "$NAME"
git switch -c development                    # all work starts here; a copy has only main
npm pkg set name="$NAME" version=0.0.0       # the first release will be 0.1.0
rm CHANGELOG.md                              # Changesets writes the project's own
cp .env.example .env
pnpm install
```

Without the CLI, choose **Use this template** on GitHub and clone the copy.

Then, once per project:

1. **Name.** Set the app name as `VITE_APP_NAME` (default in `src/env.ts`) and the title in `index.html`.
2. **Logo.** Replace the brand icon in `src/components/sidebar/AppSidebar.tsx`, `src/routes/_auth/route.tsx` (when login stays) and `public/favicon.svg`.
3. **Look.** Adjust the theme tokens in `src/styles.css` and `src/styles/tokens.css`, and the layout tokens in `src/styles/layout.css`.
4. **Pages.** Build the first feature by copying the shape of `src/routes/_dashboard/example/`, and add its line to `sidebarData.ts`, `src/lib/query.ts` and the locale files.
   Then delete the demo parts you do not need: AGENTS.md ("Removing the demo parts") lists what belongs to each.
5. **Backend.** Connect it (below). Its own template is [ocean-BACKEND](https://github.com/amoree-code/ocean-BACKEND).
6. **License.** The copy carries this template's MIT license. For a project that is not open source, delete `LICENSE` and run `npm pkg delete license`.
7. **First changeset.** Run `pnpm changeset`, choose **minor**, and describe the first version. Then commit and `git push -u origin development`.
8. **GitHub settings,** which a copy does not inherit. Allow the `Release` workflow to open its pull request (or Settings → Actions → General):

   ```bash
   gh api -X PUT "repos/{owner}/{repo}/actions/permissions/workflow" \
     -f default_workflow_permissions=read -F can_approve_pull_request_reviews=true
   ```

   In a public repository, also turn on secret scanning and push protection (Settings → Advanced Security).

## Connect a backend

1. Set `VITE_API_URL` to the backend's full URL (required, validated as a URL). To avoid CORS in dev, keep `http://localhost:5173/api` and set `VITE_API_PROXY_TARGET` to the backend so Vite proxies `/api`.
2. Adapt `src/lib/axios.ts` (base URL, headers), `src/lib/pagination.ts` (the list envelope) and `src/shared/handlers/backendError.ts` (error shapes).
3. Write each feature's `services.ts` files against the real endpoints. The example's keep their data in memory and show the axios call in a comment.

## Errors

Two handlers in `src/shared/handlers/`, and pages handle nothing themselves:

- **Validation** (`validationError.ts`): what a form's schema refuses is text under the field.
- **Backend** (`backendError.ts`): every failed request is a toast with a general message for its status. Raw backend text is never shown. A list that could not load also shows a card with "Try again".

## Adding auth, roles, WebSocket or mocks

They are not built in. [AGENTS.md](AGENTS.md) ("Adding what the template leaves out") says where each one goes.

**Remove a page:** delete `src/routes/_dashboard/<feature>` and its lines in `sidebarData.ts`, `src/lib/query.ts` and the locale files, then run `pnpm typecheck`.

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
| `release.yml` | pushes to `main` | Version Packages, then the tag, the GitHub release and the merge back |

GitHub does not start the checks of the Version Packages pull request by itself: open it and choose **Approve workflows to run**.
Hosting is the project's choice; its deploy job goes in `release.yml` after `release`.
The workflow needs one GitHub setting: "Start a new project from this template", step 8.

## License

[MIT](LICENSE) © Ameer Abdulkareem Jabbar Lami
