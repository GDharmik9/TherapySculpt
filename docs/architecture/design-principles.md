## Current application design constraints

Keep portal identity clear, centralize cross-app URL configuration, and separate public browser URLs from internal container configuration. Patient `/mobile/` serves static Expo assets without another backend. Clinical/crisis behavior remains deterministic and independently testable.
### Shared application infrastructure (2026-11-30)

- Patient `apps/web-patient` (local **3000**), Clinician `apps/web-clinician` (**3101**), Governance `apps/web-admin` (**3103**), and Fastify API (**4000**).
- Docker preview uses **3000/3001/3002**; `packages/ui-kit/src/demo-urls.ts` centralizes environment-driven portal/API/corporate/mobile URLs.
- Patient includes `/en/corporate`, `/en/demo-journey`, and the packaged Expo web companion at `/mobile/`.
- Prisma/PostgreSQL provides persistence when configured; `packages/demo-data` provides the identical deterministic offline dataset.
- Clinical scoring and crisis precedence remain deterministic in `packages/clinical-core`; demo persona links are not authentication.

---

## Previous version

_Preserved original content from before the 2026-11-30 infrastructure documentation update._

# Design principles

1. Safety before convenience: Gate 2 overrides normal navigation.
2. Deterministic clinical math: pure, testable code; no LLM scoring.
3. Non-diagnostic language: screening supports discussion, not diagnosis.
4. Human-in-the-loop escalation: positive acute signals route to human review.
5. Privacy by default: granular consent and employer/insurer firewall.
6. UAE localization: do not export health data or compute outside approved boundaries.
7. Additive preservation: unused or superseded artifacts are kept aside, not deleted.
8. Bilingual and RTL-friendly UX: patient-facing content has English and Arabic variants.