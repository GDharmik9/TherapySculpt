## Current deployment exclusions

Corporate/header/Docker/mobile packaging does not change these exclusions. `/mobile/` is an Expo **web** companion, not verified native iOS/Android production packaging. Public demo persona links do not provide authentication. Azure preparation does not prove clinical, security, legal, HIE, or residency compliance.
### Shared application infrastructure (2026-11-30)

- Patient (**3000**), Clinician (**3101**), Governance (**3103**), API (**4000**); Docker uses **3000/3001/3002**.
- `packages/ui-kit/src/demo-urls.ts` centralizes public URLs; Patient hosts `/en/corporate` and Expo web at `/mobile/`.
- Prisma/PostgreSQL provides persistence; `packages/demo-data` provides deterministic offline fallback.
- Clinical scoring/crisis decisions remain deterministic; demo links are not authentication.

---

## Previous version

_Preserved original content from before the 2026-11-30 infrastructure documentation update._

# Deliberately deferred

These items remain intentionally unused or incomplete and must stay visible rather than being removed:

- LLM scoring or risk-tier selection
- Direct production Malaffi integration
- Real patient data
- Unverified resource contacts
- Automatic Prisma execution of policy SQL
- Employer analytics over individual wellbeing data

Revisit only with explicit clinical, legal, security, and product approval.