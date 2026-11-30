## Current infrastructure traceability

The original product vision is now represented by a corporate site, three distinct portals, Fastify API, deterministic 100-user data, packaged Expo web companion, and Docker/Azure deployment preparation. Cross-app URLs and CORS are environment-driven.

Verified demo evidence is in `../implementation-summary.md`. Source `initial_details.md` remains archived at `../archive/historical-planning/initial_details.md`; this document preserves the earlier traceability matrix below.
### Shared application infrastructure (2026-11-30)

- Patient (**3000**), Clinician (**3101**), Governance (**3103**), API (**4000**); Docker uses **3000/3001/3002**.
- `packages/ui-kit/src/demo-urls.ts` centralizes public URLs; Patient hosts `/en/corporate` and Expo web at `/mobile/`.
- Prisma/PostgreSQL provides persistence; `packages/demo-data` provides deterministic offline fallback.
- Clinical scoring/crisis decisions remain deterministic; demo links are not authentication.

---

## Previous version

_Preserved original content from before the 2026-11-30 infrastructure documentation update._

# Initial-details traceability

The original `initial_details.md` is preserved at [`../archive/historical-planning/initial_details.md`](../archive/historical-planning/initial_details.md). This matrix maps its requirements to the current implementation.

| Pillar/feature | Current location | Status |
|---|---|---|
| Deterministic PHQ-2/9, GAD-7, SCOFF | `packages/clinical-core/src/scoring.ts` | implemented/added |
| Bounded C-SSRS safety subset | `packages/clinical-core/src/cssrs.ts` | added |
| Gate 2 crisis lockout and emergency routes | `packages/clinical-core/src/crisis.ts` | implemented |
| Baseline and population z-score utilities | `packages/clinical-core/src/longitudinal.ts` | added |
| Safety Plan six-step model | `packages/clinical-core/src/safety-plan.ts` | implemented |
| Consent, audit, employer roles | `packages/database/prisma/schema.prisma` | implemented |
| PostgreSQL RLS and append-only artifact | `packages/database/prisma/policies/` | added/reviewed deployment required |
| Bilingual self-help content | `packages/therapy-content/src/` | implemented |
| UAE emergency/resource directory | `packages/therapy-content/src/resources.ts` | added; facilities deferred pending verification |
| Patient/clinician/admin/mobile/API scaffold | `apps/` | implemented scaffold |
| FHIR/Malaffi connectivity | `packages/fhir-models`, `services/worker-malaffi-sync` | scaffold/deferred production integration |
| Real patient data and production certification | repository-wide | deferred |

This matrix describes a challenge/demo state, not a production readiness claim.