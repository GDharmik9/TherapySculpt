## Infrastructure consequence

Azure scripts target `uaenorth`, and public URLs/CORS origins are configured at build/deploy time. This alone does not establish residency compliance: backups, logs, keys, dependencies, identity, and integrations must also be reviewed.

General interface labels are English-first following the user's request; Arabic clinical screening/crisis content remains supported. Removal of navigation translations is not removal of clinical language support.
### Shared application infrastructure (2026-11-30)

- Patient (**3000**), Clinician (**3101**), Governance (**3103**), API (**4000**); Docker uses **3000/3001/3002**.
- `packages/ui-kit/src/demo-urls.ts` centralizes environment-driven public URLs.
- Patient hosts `/en/corporate`, `/en/demo-journey`, and Expo web at `/mobile/`.
- Prisma/PostgreSQL provides persistence; `packages/demo-data` provides deterministic offline fallback.
- Clinical scoring/crisis decisions remain deterministic; demo links are not authentication.

---

## Previous version

_Preserved original content from before the 2026-11-30 infrastructure documentation update._

# ADR-002: UAE localization

**Status:** accepted for challenge/demo.

Health data and compute are intended for approved UAE regions, represented by `uaenorth` in this scaffold. Any real service, backup, log, key, or integration requires residency review before use.