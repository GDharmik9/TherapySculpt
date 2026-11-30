## Current backend infrastructure

Fastify exposes `/health`, `/screenings`, `/demo/summary`, `/demo/users`, `/demo/triage`, and `/demo/audit`. `CORS_ALLOWED_ORIGINS` controls browser origins; development and Docker use different portal ports.

`demo-repository.ts` selects PostgreSQL when reachable and otherwise uses the deterministic generator. `prisma/seed.ts` idempotently seeds synthetic data. Production authentication, live dispatch, and HIE delivery remain outside this demo API.
### Shared application infrastructure (2026-11-30)

- Patient `apps/web-patient` (local **3000**), Clinician `apps/web-clinician` (**3101**), Governance `apps/web-admin` (**3103**), and Fastify API (**4000**).
- Docker preview uses **3000/3001/3002**; `packages/ui-kit/src/demo-urls.ts` centralizes environment-driven portal/API/corporate/mobile URLs.
- Patient includes `/en/corporate`, `/en/demo-journey`, and the packaged Expo web companion at `/mobile/`.
- Prisma/PostgreSQL provides persistence when configured; `packages/demo-data` provides the identical deterministic offline dataset.
- Clinical scoring and crisis precedence remain deterministic in `packages/clinical-core`; demo persona links are not authentication.

---

## Previous version

_Preserved original content from before the 2026-11-30 infrastructure documentation update._

# Backend

`apps/api-server` is a minimal Fastify entry point. Workers separate scoring, crisis dispatch, and Malaffi-sync responsibilities. Shared contracts and clinical-core keep behavior consistent across clients.

Before production, add reviewed authentication, authorization, idempotency, queue durability, rate limits, and clinical audit integration. Do not add LLM calls to scoring or tier selection.