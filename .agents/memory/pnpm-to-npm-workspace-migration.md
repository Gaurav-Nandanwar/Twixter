---
name: Converting a Replit pnpm-workspace monorepo to npm
description: Recipe for migrating a Replit-scaffolded pnpm-workspace monorepo (artifacts/*, lib/*, scripts) to plain npm workspaces without breaking Replit's managed workflows.
---

Replit's PNPM_WORKSPACE-stack monorepos bake pnpm into several places beyond
just `pnpm-workspace.yaml`. A full migration to npm needs all of these:

1. **`pnpm-workspace.yaml`** — delete it; add a `"workspaces"` array to root
   `package.json` (`artifacts/*`, `lib/*`, `lib/integrations/*`, `scripts`).
2. **`catalog:` version refs** — every package.json dependency pinned as
   `"catalog:"` must be replaced with the literal version string pulled from
   the (now-deleted) catalog table. npm has no catalog protocol.
3. **`workspace:*` internal refs** — replace with `"*"`; npm workspaces will
   still symlink the local package by name.
4. **Root `package.json` scripts** — pnpm's `-r --filter "./artifacts/**"`
   glob filtering has no npm equivalent; use `--workspaces --if-present` (runs
   the script in every workspace that defines it) instead of trying to
   replicate the filter glob.
5. **Per-package scripts that shell out to `pnpm`** — grep for `pnpm` inside
   `package.json` "scripts" (e.g. a `dev` script doing
   `pnpm run build && pnpm run start`) and lib codegen scripts doing
   `pnpm -w run ...`. These still "work" after migration only because the
   pnpm *binary* remains on PATH from the Nix env — but a plain clone without
   pnpm installed will fail. Convert to `npm run build && npm run start`.
6. **`artifact.toml` dev/build commands** — these are real, editable config
   (via `verifyAndReplaceArtifactToml`), not a hidden platform template.
   `[services.development].run` and `[services.production.build].args` both
   hardcode `pnpm --filter @workspace/<slug> run <script>`; rewrite to
   `npm run <script> --workspace=@workspace/<slug>`. Editing these is exactly
   what makes Replit's own managed workflows use npm afterward.
7. **`scripts/post-merge.sh`** — swap `pnpm install --frozen-lockfile` →
   `npm ci`, and `pnpm --filter <pkg> push` → `npm run push --workspace=<pkg>`.
8. **npm's stricter peer-dep resolution** — a repo that installed fine under
   pnpm can hit `ERESOLVE` under npm (e.g. a pinned `esbuild` override
   conflicting with a plugin's peerDependency range that pnpm silently
   allowed via `strict-peer-dependencies=false`). Add `legacy-peer-deps=true`
   to `.npmrc` to match pnpm's laxer default behavior.
9. **Vite `PORT`/`BASE_PATH` required-env checks** — artifact vite.config.ts
   files typically `throw` if `PORT`/`BASE_PATH` are unset, because Replit's
   workflow always injects them. A bare `npm install && npm run dev` after a
   GitHub clone (outside Replit) won't have them. Gate a fallback default on
   `process.env.REPL_ID === undefined` (that var is only set inside Replit),
   so behavior on Replit is unchanged but a local clone gets sane defaults
   (e.g. port 5173, base `/`) with zero setup.

**Why:** `.replit`'s `[agent] stack = "PNPM_WORKSPACE"` field and the
artifacts skill's own documentation table both assume pnpm; nothing forces
you to keep it, but every one of the eight touch points above must be updated
together or you get a partially-migrated repo where `npm install` works but
`npm run dev` (or the Replit workflow, or post-merge) silently still shells
out to a pnpm binary that a real external clone won't have.

**How to apply:** Do this only when the user explicitly asks to drop pnpm
(it's a deliberate, repo-wide decision) — warn them first that Replit's own
workflow/build/deploy config is wired to pnpm by default and this changes
that wiring.
