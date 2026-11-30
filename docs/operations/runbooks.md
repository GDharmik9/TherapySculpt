## Current application runbook

For development, start Patient, Clinician, Admin, and API separately on **3000/3101/3103/4000**. If links fail, inspect actual listening ports; Next.js auto-incrementing ports caused earlier routing failures.

For Docker, use `docker compose up -d --build postgres redis api-server web-patient web-clinician web-admin`, then apply/seed synthetic schema per `../setup/demo-deployment.md`. Check `/demo/summary` for `POSTGRES_DEMO` versus `OFFLINE_DEMO`.

If mobile is blank, run `pnpm test:mobile-web` against the served route. Expo 52 uses React 18.3.1; do not mix its runtime with React DOM 19.
### Shared application infrastructure (2026-11-30)

- Patient (**3000**), Clinician (**3101**), Governance (**3103**), API (**4000**); Docker uses **3000/3001/3002**.
- `packages/ui-kit/src/demo-urls.ts` centralizes public URLs; Patient hosts `/en/corporate` and Expo web at `/mobile/`.
- Prisma/PostgreSQL provides persistence; `packages/demo-data` provides deterministic offline fallback.
- Clinical scoring/crisis decisions remain deterministic; demo links are not authentication.

---

## Previous version

_Preserved original content from before the 2026-11-30 infrastructure documentation update._

# Operations runbooks

## Crisis dispatch
Preserve the critical event, route the user to emergency support and Safety Plan Step 6, and ensure the human triage queue receives the 15-minute SLA responsibility. Do not wait for an LLM or suppress a positive signal.

## Audit discrepancy
Stop destructive repair, preserve the append-only evidence, compare tamper-chain inputs, and escalate to the security/data owner.

## Data incident
Contain access, preserve evidence, follow the approved UAE incident process, and involve clinical/legal/security owners. This scaffold does not define a production notification procedure.