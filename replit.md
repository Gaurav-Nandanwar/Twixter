# Hanzo Portfolio

A single-page portfolio/agency landing site for the fictional design consultancy "Hanzo Studio," built as a React + Vite web app (`artifacts/hanzo-portfolio`) inside an npm-workspaces monorepo.

## Run & Operate

- `npm install` at the repo root — installs all workspace packages (this repo uses npm workspaces, not pnpm)
- `npm run dev` at the repo root, or `npm run dev --workspace=@workspace/hanzo-portfolio` — run the portfolio site
- `npm run dev --workspace=@workspace/api-server` — run the API server (only needed if a backend is added later)
- `npm run typecheck` — full typecheck across all packages
- `npm run build` — typecheck + build all packages
- `npm run codegen --workspace=@workspace/api-spec` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `npm run push --workspace=@workspace/db` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string (only if a package uses the DB)
- On Replit, `PORT`/`BASE_PATH` are injected automatically by the managed workflow. Outside Replit (e.g. a fresh clone in VS Code), the frontend Vite configs fall back to sensible local defaults so `npm install && npm run dev` works with no extra setup.

## Stack

- npm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite, Tailwind CSS v4, Framer Motion, Lenis smooth scroll
- API: Express 5 (shared `api-server` artifact, unused by this site so far)
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle) for the API, Vite for frontends

## Where things live

_Populate as you build — short repo map plus pointers to the source-of-truth file for DB schema, API contracts, theme files, etc._

## Architecture decisions

_Populate as you build — non-obvious choices a reader couldn't infer from the code (3-5 bullets)._

## Product

_Describe the high-level user-facing capabilities of this app once they exist._

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

_Populate as you build — sharp edges, "always run X before Y" rules._

## User preferences

- Package management: this project was migrated from pnpm to npm workspaces at the user's request, so that cloning to GitHub/VS Code only requires `npm install` + `npm run dev` (no pnpm needed). Keep using npm-native syntax (`npm run <script> --workspace=<name>`) for all workspace commands, and avoid reintroducing pnpm-only syntax (`catalog:`, `workspace:*`, `--filter`).

## Pointers

- See the `pnpm-workspace` skill for general workspace structure and TypeScript setup conventions — the doc examples still show pnpm commands, but the actual package manager in this repo is npm; translate `pnpm --filter @workspace/X run Y` to `npm run Y --workspace=@workspace/X`.
