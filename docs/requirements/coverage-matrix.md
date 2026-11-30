## Current infrastructure evidence

| Requirement | Current evidence |
|---|---|
| Distinct portal identity | Shared `AppHeader` with Patient, Clinician, Governance variants |
| Working cross-app navigation | Central `demo-urls.ts`, fixed dev scripts, verified HTTP routes |
| Corporate/demo entry | Patient `/en/corporate` and `/en/demo-journey` |
| Mobile presentation | Expo export served at Patient `/mobile/`, DOM smoke-tested |
| Deployment packaging | Standalone Next.js builds and four successful Docker images |
| Repeatable evaluation | 100-user deterministic dataset and 193 audit events |
| Preservation | Historical docs archived; previous doc versions retained below current guidance |

These establish demo readiness, not clinical production certification.
### Shared application infrastructure (2026-11-30)

- Patient (**3000**), Clinician (**3101**), Governance (**3103**), API (**4000**); Docker uses **3000/3001/3002**.
- `packages/ui-kit/src/demo-urls.ts` centralizes public URLs; Patient hosts `/en/corporate` and Expo web at `/mobile/`.
- Prisma/PostgreSQL provides persistence; `packages/demo-data` provides deterministic offline fallback.
- Clinical scoring/crisis decisions remain deterministic; demo links are not authentication.

---

## Previous version

_Preserved original content from before the 2026-11-30 infrastructure documentation update._

# Coverage matrix

| Requirement | Evidence |
|---|---|
| Safety-critical deterministic math | `packages/clinical-core`, clinical tests |
| Crisis lockout | `crisis.ts`, `cssrs.ts`, Gate 2 tests |
| UAE/privacy boundary | Prisma schema, policy artifact, security docs |
| Bilingual resources | `packages/therapy-content/src/resources.ts` |
| Preserve unused work | `.cursor/rules/04-preservation-and-cycle.mdc`, `CONTRIBUTING.md`, `docs/not-using/` |
| Traceability | `docs/requirements/initial-details-traceability.md` |