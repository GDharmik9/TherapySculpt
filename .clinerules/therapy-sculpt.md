# TherapySculpt — Cline project shim

- Read [`docs/AI_MASTER_CONTEXT.md`](../docs/AI_MASTER_CONTEXT.md) first; it is the single source for architecture and safety rules.
- Read only the named target workspace/package and direct dependencies.
- Use `pnpm --filter <workspace> typecheck`, `build`, or `test`.
- Exclude `.stitch-ref*`, `docs/archive/`, `node_modules/`, `pnpm-lock.yaml`, `.next/`, `.turbo/`, `dist/`, and `coverage/` from broad searches.
- Preserve user edits and report only verified capabilities; do not claim demo integrations are production-connected.
