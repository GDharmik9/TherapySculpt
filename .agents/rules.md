# Agent rules — pointer shim

- Read [`docs/AI_MASTER_CONTEXT.md`](../docs/AI_MASTER_CONTEXT.md) and only the named target workspace/package.
- Treat Stitch exports as read-only visual references; never paste raw HTML, scripts, or CDN stylesheet links.
- Use strict typed React components and the target app's existing tokens/primitives; do not assume dependencies that are not declared.
- Validate with `pnpm --filter <workspace> typecheck` and the relevant `build`/`test` task.
- Exclude `.stitch-ref*`, `docs/archive/`, `node_modules/`, lockfiles, and generated outputs from broad searches.
- The master context is the only source for clinical, privacy, domain, and roadmap rules.
