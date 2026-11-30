## Current application attack surface

Public entry points now include three portals, corporate/demo pages, Fastify demo endpoints, and Patient `/mobile/`. Environment-driven URLs prevent stale-port routing but do not provide authentication. CORS restricts browser origins; it is not authorization.

The mobile route resolves assets beneath `public/mobile` and rejects paths outside that root. Demo APIs expose synthetic data only; never point them at real patient records without production access controls and audit review.
### Shared application infrastructure (2026-11-30)

- Patient (**3000**), Clinician (**3101**), Governance (**3103**), API (**4000**); Docker uses **3000/3001/3002**.
- `packages/ui-kit/src/demo-urls.ts` centralizes public URLs; Patient hosts `/en/corporate` and Expo web at `/mobile/`.
- Prisma/PostgreSQL provides persistence; `packages/demo-data` provides deterministic offline fallback.
- Clinical scoring/crisis decisions remain deterministic; demo links are not authentication.

---

## Previous version

_Preserved original content from before the 2026-11-30 infrastructure documentation update._

# Threat model

Primary threats include employer inference, unauthorized clinician access, crisis signal suppression, tampered audit records, data export outside UAE boundaries, prompt/LLM misuse, and unverified emergency information.

Controls include role separation, PostgreSQL policy review, deterministic clinical-core tests, Gate 2 lockout, append-only audit metadata, no LLM scoring, data localization, and explicit resource verification status. Residual risk remains until deployment controls and clinical review are complete.