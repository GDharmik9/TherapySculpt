## Current application infrastructure

TherapySculpt now has a corporate product website, three distinct portals, an Expo patient companion, Fastify demo API, and repeatable 100-user synthetic dataset. Commit `40d8dea` prepared it for deployment.

Verification passed **11/11 test tasks**, **15/15 production build tasks**, and all four application Docker image builds. The dataset has **100 users, 96 patients, 193 audit events, and 24 patients per tier**.

Use `docs/jury-demo-guide.md` for evaluation and `docs/setup/demo-deployment.md` for Docker/Azure. The mobile entry point is **`/mobile/` on the Patient portal**.
### Shared application infrastructure (2026-11-30)

- Patient `apps/web-patient` (local **3000**), Clinician `apps/web-clinician` (**3101**), Governance `apps/web-admin` (**3103**), and Fastify API (**4000**).
- Docker preview uses **3000/3001/3002**; `packages/ui-kit/src/demo-urls.ts` centralizes environment-driven portal/API/corporate/mobile URLs.
- Patient includes `/en/corporate`, `/en/demo-journey`, and the packaged Expo web companion at `/mobile/`.
- Prisma/PostgreSQL provides persistence when configured; `packages/demo-data` provides the identical deterministic offline dataset.
- Clinical scoring and crisis precedence remain deterministic in `packages/clinical-core`; demo persona links are not authentication.

---

## Previous version

_Preserved original content from before the 2026-11-30 infrastructure documentation update._

# TherapySculpt

TherapySculpt is a challenge/demo scaffold for a UAE-localized stepped-care mental-wellbeing platform. It combines calm-mind content, deterministic screening, clinician triage, consented FHIR exchange, and a hard-coded crisis safety gate.

## Important disclaimer

This repository is **not legally certified, clinically validated, or production-ready**. It requires review by licensed clinicians, UAE legal and privacy specialists, security engineers, data-protection officers, and deployment teams before use with real people or health data. Emergency information must be verified for the target deployment.

## Start

1. Install Node.js 20+ and pnpm 9+.
2. Copy `.env.example` to a deployment-specific environment file; keep all health data and compute in an approved UAE region such as `uaenorth`.
3. Run `pnpm install`.
4. Run `pnpm test:clinical`, then `pnpm build`.

The API is intentionally minimal and uses deterministic `@therapy-sculpt/clinical-core` functions. No LLM is used for scoring or risk-tier selection.

## Workspace map

- `packages/clinical-core`: pure scoring, bilingual crisis detection, emergency routes, and safety plan model.
- `packages/contracts`: Zod request/response contracts and role firewall.
- `packages/database`: Prisma data model for Emirates identity, consent, encounters, assessments, and append-only audit records.
- `packages/fhir-models`: minimal FHIR R4 interfaces.
- `packages/therapy-content`: bilingual CBT and calming content.
- `packages/ui-kit`: small React RTL-aware safety components.
- `apps/*`: patient, clinician, admin, mobile, and API entrypoints.
- `services/*`: queue worker entrypoints with documented responsibilities.

## Demo and deployment

- **Local demo:** see [the jury demo guide](docs/jury-demo-guide.md) for seeded data, portal URLs, and the six-step walkthrough.
- **Docker/Azure preparation:** see [the demo deployment guide](docs/setup/demo-deployment.md). The Patient app packages the Expo web companion at `/mobile/`.
- **Corporate website:** `/en/corporate` on the Patient portal.

## Clinical safety shape

PHQ-9 Question 9 above zero or a bilingual acute-crisis pattern forces `TIER_4`, `criticalFlag: true`, disables general navigation/AI, exposes UAE emergency routes and Safety Plan Step 6, and creates a 15-minute triage-dispatch responsibility. This scaffold does not replace human clinical judgment or emergency services.