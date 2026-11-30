## Current runtime observation points

Monitor Fastify `/health` and `/demo/summary`, the three portal entry routes, and Patient `/mobile/`. The summary distinguishes `POSTGRES_DEMO` from `OFFLINE_DEMO`, essential for detecting fallback during a demo/deployment.

Container builds were smoke-tested locally; production uptime, latency, error-rate, and audit dashboards are not yet verified evidence. A Docker build or Git commit is not operational monitoring.
### Shared application infrastructure (2026-11-30)

- Patient (**3000**), Clinician (**3101**), Governance (**3103**), API (**4000**); Docker uses **3000/3001/3002**.
- `packages/ui-kit/src/demo-urls.ts` centralizes public URLs; Patient hosts `/en/corporate` and Expo web at `/mobile/`.
- Prisma/PostgreSQL provides persistence; `packages/demo-data` provides deterministic offline fallback.
- Clinical scoring/crisis decisions remain deterministic; demo links are not authentication.

---

## Previous version

_Preserved original content from before the 2026-11-30 infrastructure documentation update._

# Observability

Monitor API health, worker lag, crisis dispatch latency, Gate 2 lockout counts, failed audit writes, policy denials, and localization violations. Logs must avoid unnecessary patient content and secrets.

Alerts should be actionable, access-controlled, retained according to approved policy, and reviewed for demographic fairness without exposing individual wellbeing data to employers or insurers.