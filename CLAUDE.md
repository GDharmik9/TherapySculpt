# TherapySculpt — Claude project shim

- **Canonical context:** read [`docs/AI_MASTER_CONTEXT.md`](docs/AI_MASTER_CONTEXT.md) first; it owns current architecture, clinical/security guardrails, status, and roadmap.
- Read only the target workspace/package files needed for this task; do not scan the whole repo.
- Use scoped validation: `pnpm --filter <workspace> typecheck`, `build`, or `test`.
- Exclude `.stitch-ref*`, `docs/archive/`, `node_modules/`, `pnpm-lock.yaml`, `.next/`, `.turbo/`, `dist/`, and `coverage/` from broad searches.
- Check current file contents before editing; preserve user changes and unrelated historical material.
- If this shim conflicts with the master context, the master context wins.

## Previous version

Preserved in [`docs/archive/ai-context/legacy-rules-2026-12-03.md`](docs/archive/ai-context/legacy-rules-2026-12-03.md).