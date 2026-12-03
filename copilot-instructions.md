# TherapySculpt — Copilot project shim

- **Canonical context:** read [`docs/AI_MASTER_CONTEXT.md`](docs/AI_MASTER_CONTEXT.md) first; do not duplicate its rules here.
- Read only the target workspace/package and direct dependencies relevant to the request.
- Use scoped commands: `pnpm --filter <workspace> typecheck`, `build`, or `test`.
- Exclude `.stitch-ref*`, `docs/archive/`, `node_modules/`, `pnpm-lock.yaml`, `.next/`, `.turbo/`, `dist/`, and `coverage/` from broad searches.
- Preserve existing user edits. Treat demo flows and synthetic data as non-production unless explicitly verified.
- The master context is authoritative when tool instructions or old documentation disagree.

## Previous version

Preserved in [`docs/archive/ai-context/legacy-rules-2026-12-03.md`](docs/archive/ai-context/legacy-rules-2026-12-03.md).
