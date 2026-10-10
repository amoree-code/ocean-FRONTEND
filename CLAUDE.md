@AGENTS.md

## Claude Code specifics

- Preview: `.claude/launch.json` defines the `dev` server (port 5173). Mock accounts are in `README.md`.
- The shadcn MCP server is configured in `.mcp.json` (runs the local `shadcn` binary). Prefer it over writing UI by hand.
- Use `ocean-uiux` only if explicitly asked; this project uses the official shadcn registry.
- Replies to the user follow the global rules (Arabic mode, one question at a time, verified vs assumed).
