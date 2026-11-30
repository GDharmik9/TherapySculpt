## Current demo data infrastructure

`packages/demo-data` deterministically generates **100 users**: 96 patients plus nurse, GP, auditor, and blocked employer accounts. It also generates consents, assessments, encounters, and **193 audit events**, with exactly **24 patients per care tier**.

The Prisma seed is idempotent and targets PostgreSQL when `DATABASE_URL` is configured. Otherwise the repository returns `OFFLINE_DEMO` using the same generator; this is not database persistence. Patient display names come from the demo profile because `User` has no display-name column.
### Shared application infrastructure (2026-11-30)

- Patient (**3000**), Clinician (**3101**), Governance (**3103**), API (**4000**); Docker uses **3000/3001/3002**.
- `packages/ui-kit/src/demo-urls.ts` centralizes environment-driven public URLs.
- Patient hosts `/en/corporate`, `/en/demo-journey`, and Expo web at `/mobile/`.
- Prisma/PostgreSQL provides persistence; `packages/demo-data` provides deterministic offline fallback.
- Clinical scoring/crisis decisions remain deterministic; demo links are not authentication.

---

## Previous version

_Preserved original content from before the 2026-11-30 infrastructure documentation update._

# Data

Prisma models cover users, independent consent, assessments, encounters, and audit records. `packages/database/prisma/policies/security.sql` is a deployment-reviewed PostgreSQL artifact, not an automatic migration.

Health data and compute are intended for approved UAE regions. Missing observations are not imputed. Audit records require append-only semantics, chained tamper hashes, and 25-year retention metadata.