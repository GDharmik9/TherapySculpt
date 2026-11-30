## Infrastructure consequence

The shared header exposes Governance navigation only as a synthetic demo route; it does not grant employer, HR, or insurer access. Fastify retains its role pre-handler, and blocked commercial-role requests return HTTP 403. Demo navigation is not authentication or a substitute for database/API authorization.
### Shared application infrastructure (2026-11-30)

- Patient (**3000**), Clinician (**3101**), Governance (**3103**), API (**4000**); Docker uses **3000/3001/3002**.
- `packages/ui-kit/src/demo-urls.ts` centralizes public URLs; Patient hosts `/en/corporate` and Expo web at `/mobile/`.
- Prisma/PostgreSQL provides persistence; `packages/demo-data` provides deterministic offline fallback.
- Clinical scoring/crisis decisions remain deterministic; demo links are not authentication.

---

## Previous version

_Preserved original content from before the 2026-11-30 infrastructure documentation update._

# ADR-003: employer firewall

**Status:** accepted for challenge/demo.

Employers, HR, and insurers must not receive individual wellbeing or clinical data. Role checks in shared code are complemented by a deployment-reviewed PostgreSQL RLS artifact. Population-level fairness reporting must not become individual employer analytics.