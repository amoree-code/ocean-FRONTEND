---
"frontend-template": major
---

Errors have two handlers, and pages handle none themselves: what a form refuses is text under its field, and every failed request is a toast, sent once from the query client. "Try again" on a list that could not load asks the server again, a toast can be closed without closing the dialog under it, and a refused request is no longer repeated. The empty, error and not-found states share one card (`AppState`), and the loading and paging parts are simpler. `shared/` holds only the two handlers; query keys, pagination and languages moved to `lib/`. `pnpm template:remove` is gone: AGENTS.md lists what to delete for each demo part.
