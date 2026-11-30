## Current deployment security boundaries

API CORS is configurable for separate portal origins, and deployment scripts supply public origins. Demo navigation is not authentication, synthetic consent is not a production consent service, and the audit demo is not a WORM ledger.

No clinical production approval is implied by successful Docker builds. Real deployments still require identity/session enforcement, secrets management, approved network controls, migration/backup review, and clinical/legal/privacy/security sign-off.
### Shared application infrastructure (2026-11-30)

- Patient (**3000**), Clinician (**3101**), Governance (**3103**), API (**4000**); Docker uses **3000/3001/3002**.
- `packages/ui-kit/src/demo-urls.ts` centralizes public URLs; Patient hosts `/en/corporate` and Expo web at `/mobile/`.
- Prisma/PostgreSQL provides persistence; `packages/demo-data` provides deterministic offline fallback.
- Clinical scoring/crisis decisions remain deterministic; demo links are not authentication.

---

## Previous version

_Preserved original content from before the 2026-11-30 infrastructure documentation update._

# Security and compliance posture

This challenge/demo scaffold reflects UAE localization, granular revocable consent, employer/insurer isolation, append-only audit intent, and bilingual crisis handling. It is not a legal certification or clinical compliance assertion.

Review Federal Law No. 2 of 2019, applicable DoH/ADHICS requirements, retention, encryption, identity binding, access reviews, and breach response with qualified specialists before production.