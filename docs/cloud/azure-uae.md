## Current Azure application infrastructure

The Bash and PowerShell scripts build four application images and pass public portal, corporate, and API URLs at build time. API CORS is restricted to the three public portal origins. Patient also serves Expo at `/mobile/`.

The scripts provision real resources and may incur cost. They were prepared but not executed during latest verification. Establish reviewed migrations, backups, authentication, and approvals before production claims.
### Shared application infrastructure (2026-11-30)

- Patient (**3000**), Clinician (**3101**), Governance (**3103**), API (**4000**); Docker uses **3000/3001/3002**.
- `packages/ui-kit/src/demo-urls.ts` centralizes environment-driven public URLs.
- Patient hosts `/en/corporate`, `/en/demo-journey`, and Expo web at `/mobile/`.
- Prisma/PostgreSQL provides persistence; `packages/demo-data` provides deterministic offline fallback.
- Clinical scoring/crisis decisions remain deterministic; demo links are not authentication.

---

## Previous version

_Preserved original content from before the 2026-11-30 infrastructure documentation update._

# Azure UAE deployment notes

The scaffold targets approved UAE hosting boundaries, with `uaenorth` as the current region marker. A real deployment requires Azure architecture, identity, network, backup, monitoring, data-protection, and clinical/legal approval.

Keep health data, compute, logs, backups, and keys within approved boundaries. Validate service availability and residency for every selected Azure service before deployment.