## Current high-level architecture

The presentation tier has Patient, Clinician, and Governance Next.js applications plus the corporate website and Expo web companion. Fastify is the application tier; Prisma/PostgreSQL with deterministic offline fallback is the data tier. Shared UI/configuration is in `packages/ui-kit`; clinical scoring remains isolated in `packages/clinical-core`.

Docker exposes portals on `3000/3001/3002` and API on `4000`. Azure builds use public portal/API URLs and explicit CORS origins. `/mobile/` is served by Patient rather than a separate backend.
### Shared application infrastructure (2026-11-30)

- Patient `apps/web-patient` (local **3000**), Clinician `apps/web-clinician` (**3101**), Governance `apps/web-admin` (**3103**), and Fastify API (**4000**).
- Docker preview uses **3000/3001/3002**; `packages/ui-kit/src/demo-urls.ts` centralizes environment-driven portal/API/corporate/mobile URLs.
- Patient includes `/en/corporate`, `/en/demo-journey`, and the packaged Expo web companion at `/mobile/`.
- Prisma/PostgreSQL provides persistence when configured; `packages/demo-data` provides the identical deterministic offline dataset.
- Clinical scoring and crisis precedence remain deterministic in `packages/clinical-core`; demo persona links are not authentication.

---

## Previous version

_Preserved original content from before the 2026-11-30 infrastructure documentation update._

# High-level design

TherapySculpt is a pnpm/Turborepo monorepo with patient web/mobile experiences, clinician/admin portals, a minimal API, workers, and shared packages. `packages/clinical-core` is pure deterministic TypeScript. Crisis signals produce Gate 2 lockout and human escalation; no LLM calculates scores or tiers.

Data is designed for approved UAE regions such as `uaenorth`. Consent is granular, employer/insurer access is blocked, and clinical access is audit logged. This is a challenge/demo architecture pending professional review.