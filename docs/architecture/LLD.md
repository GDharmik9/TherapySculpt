## Current low-level implementation map

- `packages/ui-kit/src/demo-urls.ts`: environment-driven public URLs.
- `AppHeader.tsx`: distinct portal branding and evaluator navigation.
- Patient `corporate/page.tsx`: product and demo links.
- Patient `app/mobile/route.ts`: Expo HTML/JS delivery with `/mobile/_expo/` asset rewriting.
- API `main.ts`: health/demo/screening routes, role pre-handler, and configurable CORS.
- Triage/audit `data-source.ts`: API reads with deterministic fallback.

All portals use Next.js standalone output. Docker explicitly copies public/static assets because Turbo pruning does not preserve every public file automatically.
### Shared application infrastructure (2026-11-30)

- Patient `apps/web-patient` (local **3000**), Clinician `apps/web-clinician` (**3101**), Governance `apps/web-admin` (**3103**), and Fastify API (**4000**).
- Docker preview uses **3000/3001/3002**; `packages/ui-kit/src/demo-urls.ts` centralizes environment-driven portal/API/corporate/mobile URLs.
- Patient includes `/en/corporate`, `/en/demo-journey`, and the packaged Expo web companion at `/mobile/`.
- Prisma/PostgreSQL provides persistence when configured; `packages/demo-data` provides the identical deterministic offline dataset.
- Clinical scoring and crisis precedence remain deterministic in `packages/clinical-core`; demo persona links are not authentication.

---

## Previous version

_Preserved original content from before the 2026-11-30 infrastructure documentation update._

# Low-level design

- Clinical scoring: `packages/clinical-core/src/scoring.ts`
- Crisis and Gate 2: `packages/clinical-core/src/crisis.ts`
- C-SSRS bounded screen: `packages/clinical-core/src/cssrs.ts`
- Longitudinal statistics: `packages/clinical-core/src/longitudinal.ts`
- Database model: `packages/database/prisma/schema.prisma`
- Reviewed PostgreSQL policy artifact: `packages/database/prisma/policies/security.sql`
- Bilingual content/resources: `packages/therapy-content/src/`

Missing numeric answers are not imputed. Zero-variance or insufficient baselines return `null` z-score inputs. All screening output is non-diagnostic.