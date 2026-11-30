## Current contribution infrastructure

Preserve the three-portal architecture and centralized URL configuration. Do not hard-code replacement localhost links in headers or corporate/demo pages. Supply public URLs through `NEXT_PUBLIC_*` build arguments and keep local ports aligned with each app's `dev` script.

For infrastructure changes run `pnpm test`, `pnpm build`, TypeScript checks, and `docker compose config --quiet`. Build affected production images and test actual HTTP routes. For Expo changes run the mobile DOM smoke test against `/mobile/`.

When changing project Markdown, retain its earlier content below `## Previous version

_Preserved original content from before the 2026-11-30 infrastructure documentation update._

# Contributing

TherapySculpt is a challenge/demo scaffold. Do not remove, rename, destructively overwrite, or silently replace existing code, docs, configuration, or features. Keep unused work aside. Superseded material may be moved or copied to `docs/archive/` only after explicit approval and with a dated explanatory note.

Each cycle follows **inspect -> plan -> additive change -> test -> docs -> review**.

## Required gates

- Run `pnpm test:clinical`.
- Run `pnpm build`.
- Run diagnostics/type checks where available.
- Preserve user-modified configuration, including web app `tsconfig.json` files.
- Obtain clinical safety review for scoring, crisis, consent, patient messaging, or emergency routing changes.
- Update relevant documentation and `docs/requirements/initial-details-traceability.md` when requirements change.

Never use an LLM to calculate clinical scores or risk tiers, and never add real patient data or unverified emergency contacts.