@AGENTS.md

## Claude Code specifics

The rules above apply in full; this section only adds what is specific to Claude Code.

- **Run the app:** `.claude/launch.json` defines the `dev` server (port 5173). Mock accounts (mocks module) are in `README.md` (Quick start).
- **UI components:** the shadcn MCP server in `.mcp.json` runs the local `shadcn` binary; use it to find and add components
  instead of writing UI by hand. Use the official shadcn registry only; do not pull from other registries unless asked.
- **Browser check:** verify UI with Claude in Chrome when it is connected. Otherwise drive the dev server with the project's
  Playwright from a script in the scratchpad (never add it to `e2e/`). Cover desktop and mobile, light and dark (set `localStorage.theme`), and `en` and `ar`
  (set `localStorage.locale`) while the i18n module is kept. Then say which of these you looked at.
- **Before a pull request:** run the Definition of done, then `/code-review` (and `/security-review` when auth, tokens or HTTP code changed).
- **Delegation:** use subagents for broad searches or independent work. Their results are not verified until you check them yourself.
- **Memory:** do not copy rules from this file or `AGENTS.md` into memory. Change the rule here instead, and only after the user approves.
- Your personal global instructions (`~/.claude/CLAUDE.md`) still apply on top of this file.
