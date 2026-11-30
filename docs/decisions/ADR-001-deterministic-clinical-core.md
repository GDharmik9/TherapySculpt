## Infrastructure consequence

All three portals and the API consume the same deterministic clinical-core functions; corporate/header/deployment work does not introduce LLM scoring or crisis decisions. Offline and PostgreSQL paths use the same generator so presentation differences do not alter clinical arithmetic.
### Shared application infrastructure (2026-11-30)

- Patient (**3000**), Clinician (**3101**), Governance (**3103**), API (**4000**); Docker uses **3000/3001/3002**.
- `packages/ui-kit/src/demo-urls.ts` centralizes environment-driven public URLs.
- Patient hosts `/en/corporate`, `/en/demo-journey`, and Expo web at `/mobile/`.
- Prisma/PostgreSQL provides persistence; `packages/demo-data` provides deterministic offline fallback.
- Clinical scoring/crisis decisions remain deterministic; demo links are not authentication.

---

## Previous version

_Preserved original content from before the 2026-11-30 infrastructure documentation update._

# ADR-001: deterministic clinical core

**Status:** accepted for challenge/demo.

Clinical scores and risk tiers use pure deterministic functions. LLMs may not calculate scores, infer missing answers, or choose escalation. This makes behavior testable and keeps Gate 2 safety decisions explicit.