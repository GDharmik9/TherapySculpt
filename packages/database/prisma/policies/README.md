## Current demo database infrastructure

The demo seed uses the existing Prisma schema and an idempotent 100-user generator. It does not automatically apply the PostgreSQL RLS policies in this directory. API access falls back to deterministic offline data if PostgreSQL is unavailable.

Before production, apply and test these policies through reviewed migrations, enforce real authenticated actor claims, and verify that demo persona navigation cannot bypass role or tenant controls.
### Shared application infrastructure (2026-11-30)

- Patient (**3000**), Clinician (**3101**), Governance (**3103**), API (**4000**); Docker uses **3000/3001/3002**.
- `packages/ui-kit/src/demo-urls.ts` centralizes public URLs; Patient hosts `/en/corporate` and Expo web at `/mobile/`.
- Prisma/PostgreSQL provides persistence; `packages/demo-data` provides deterministic offline fallback.
- Clinical scoring/crisis decisions remain deterministic; demo links are not authentication.

---

## Previous version

_Preserved original content from before the 2026-11-30 infrastructure documentation update._

# Deployment-reviewed PostgreSQL policies

`security.postgresql.md` contains the complete additive deployment artifact for PostgreSQL row-level security, the employer/insurer firewall, and append-only audit protection. `security.sql` is retained as a compatibility pointer because the workspace diagnostics provider parses `.sql` files as SQL Server. Neither file is executed automatically by Prisma. A database owner and security reviewer must adapt role names, session claims, migration ordering, and operational break-glass controls before deployment.