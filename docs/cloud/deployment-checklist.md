## Current demo deployment readiness

Completed for the synthetic demo: **11/11 test tasks**, **15/15 production builds**, four Docker image builds, standalone route checks, mobile runtime checks, and Compose/script syntax validation. Commands are in `../setup/demo-deployment.md`.

Still required before clinical production: production authentication/authorization, approved migrations/backups, clinical/privacy/security approvals, live dispatch/HIE integration, and native-device verification. Demo navigation is not an identity system.
### Shared application infrastructure (2026-11-30)

- Patient (**3000**), Clinician (**3101**), Governance (**3103**), API (**4000**); Docker uses **3000/3001/3002**.
- `packages/ui-kit/src/demo-urls.ts` centralizes environment-driven public URLs.
- Patient hosts `/en/corporate`, `/en/demo-journey`, and Expo web at `/mobile/`.
- Prisma/PostgreSQL provides persistence; `packages/demo-data` provides deterministic offline fallback.
- Clinical scoring/crisis decisions remain deterministic; demo links are not authentication.

---

## Previous version

_Preserved original content from before the 2026-11-30 infrastructure documentation update._

# Deployment checklist

- [ ] Clinical, legal, privacy, security, and UAE deployment approval
- [ ] Region/residency confirmed for each service, backup, log, and key
- [ ] Managed identity and least privilege reviewed
- [ ] PostgreSQL RLS artifact adapted and reviewed
- [ ] Employer/HR/insurer firewall tested
- [ ] Append-only audit retention and tamper-chain operations tested
- [ ] Gate 2 and C-SSRS subset tests pass
- [ ] Emergency routing and local facility contacts clinically verified
- [ ] No real patient data in demo environments
- [ ] Rollback, incident, and break-glass runbooks approved