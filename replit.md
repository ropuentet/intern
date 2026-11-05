# intern

A minimalist, arcade-style internship interview practice tool: pick a role, answer one question at a time against a 90s timer, then reveal a mini mind map of an ideal answer's structure.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/intern` — frontend-only web app (no backend/db)
- `artifacts/intern/src/data/*.ts` — one 50-question bank per role + mind maps (built via `makeBank` in `build.ts`). 11 roles: accounting & finance, aerospace, business development & sales, data scientist, electrical, machine learning engineer, mechanical, product manager, quantitative researcher / trader, software engineer, supply chain & logistics. `questions.ts` registers roles (kept a–z) for the home screen's scrolling list.

## Architecture decisions

_Populate as you build — non-obvious choices a reader couldn't infer from the code (3-5 bullets)._

## Product

_Describe the high-level user-facing capabilities of this app once they exist._

## User preferences

- everything in the ui must be lowercase; black background, white text, near-empty "beta / arcade" feel
- keep it simple: role pick → question + 90s timer → done → mind map → next. nothing more.
- each session = fresh random order, no repeats until all 50 are done; then just prompt "start practice" again. timer hitting 0 auto-reveals the mind map.
- no stats/counters: no question-mix line on home, no "01 / 50" during practice.

## Gotchas

_Populate as you build — sharp edges, "always run X before Y" rules._

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
