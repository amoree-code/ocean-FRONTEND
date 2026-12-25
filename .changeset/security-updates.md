---
"frontend-template": patch
---

Update packages with security alerts (axios, zod, TanStack Router, Vite, shadcn and what they bring in): `pnpm audit` reports none. The size check uses `@size-limit/file` instead of the preset, which installed a headless browser it never used.
