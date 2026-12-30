## Latest — 2026-12-30 (India / AWS single-host)

Primary deployment is now **AWS `ap-south-1` (Mumbai, India)** on a single EC2
host with **self-hosted PostgreSQL + Redis → $0 database cost**. Provider files
moved to [`../../deploy/`](../../deploy/); full runbook:
[`aws-deployment.md`](aws-deployment.md). Azure entrypoints now live in
[`../../deploy/azure/`](../../deploy/azure/). The Azure/UAE content below is
retained as the previous baseline.

---

## Current verified deployment baseline

This guide reflects commit **`40d8dea`**. Verification completed with **11/11 test tasks**, **15/15 production build tasks**, and successful Patient/Clinician/Admin/API Docker image builds. Container routes and Patient-hosted `/mobile/` were smoke-tested.

Development uses **3000/3101/3103**; Docker preview uses **3000/3001/3002**. Portal/API/corporate/mobile URLs are centralized in `packages/ui-kit/src/demo-urls.ts` and supplied through environment variables.

Azure scripts pass public URLs/CORS origins and no longer print connection secrets in PowerShell output. They were syntax-checked, but no new Azure deployment was executed during verification.
### Shared application infrastructure (2026-11-30)

- Patient (**3000**), Clinician (**3101**), Governance (**3103**), API (**4000**); Docker uses **3000/3001/3002**.
- `packages/ui-kit/src/demo-urls.ts` centralizes public URLs; Patient hosts `/en/corporate` and Expo web at `/mobile/`.
- Prisma/PostgreSQL provides persistence; `packages/demo-data` provides deterministic offline fallback.
- Clinical scoring/crisis decisions remain deterministic; demo links are not authentication.

---

## Previous version

_Preserved original content from before the 2026-11-30 infrastructure documentation update._

# Demo deployment guide

This guide prepares the **synthetic-data evaluation demo** for a Docker host or Azure Container Apps. It is not approval for clinical production use. Do not use real patient data until the clinical, privacy, security, authentication, and integration controls in `docs/cloud/deployment-checklist.md` are implemented and reviewed.

## What is packaged

- Patient, clinician, and governance Next.js standalone containers.
- Fastify demo API with PostgreSQL persistence when `DATABASE_URL` is reachable and deterministic offline fallback otherwise.
- PostgreSQL and Redis for the local Docker preview.
- Expo web companion served by the Patient app at **`/mobile/`**.
- Environment-driven portal, corporate, mobile, and API links. Local development uses ports **3000, 3101, 3103**; Docker preview uses **3000, 3001, 3002**.

## 1. Local development

```bash
pnpm install --frozen-lockfile
pnpm test
pnpm build
pnpm --dir apps/web-patient dev
pnpm --dir apps/web-clinician dev
pnpm --dir apps/web-admin dev
```

The three package scripts now pin their own development ports, so Next.js cannot silently select mismatched URLs. Start the API separately with `pnpm --dir apps/api-server exec tsx src/main.ts`. Set `DATABASE_URL` to use PostgreSQL rather than the offline deterministic dataset.

## 2. Docker demo preview

Use a private `.env` file based on `.env.example`; never commit real credentials. Change the default development database password before exposing Docker beyond your workstation.

```bash
# Validate the resolved Compose configuration
docker compose config --quiet

# Build and start the application and data services
docker compose up -d --build postgres redis api-server web-patient web-clinician web-admin

# Apply the demo schema and seed only synthetic records (first deployment only)
docker compose exec api-server pnpm --dir packages/database run db:push
docker compose exec api-server pnpm --dir packages/database run db:seed

# Inspect health and dataset counts
curl http://localhost:4000/health
curl http://localhost:4000/demo/summary
```

Open:

| Surface | URL |
|---|---|
| Corporate website | http://localhost:3000/en/corporate |
| Patient | http://localhost:3000/en |
| Clinician | http://localhost:3001/en/triage-board |
| Governance | http://localhost:3002/en/audit-ledger |
| Mobile companion | http://localhost:3000/mobile/ |
| API summary | http://localhost:4000/demo/summary |

The Compose defaults pass the matching portal URLs and CORS origins at image-build time. If ports or public domains change, set `NEXT_PUBLIC_PATIENT_APP_URL`, `NEXT_PUBLIC_CLINICIAN_APP_URL`, `NEXT_PUBLIC_ADMIN_APP_URL`, `NEXT_PUBLIC_CORPORATE_URL`, `NEXT_PUBLIC_API_URL`, and `CORS_ALLOWED_ORIGINS`, then **rebuild** the images.

For the Azure production deployment, the scripts bake the custom domains `patient.therapysculpt.tech`, `clinician.therapysculpt.tech`, `admin.therapysculpt.tech`, `api.therapysculpt.tech`, and `therapysculpt.tech/en/corporate` into the public Next.js links. These hostnames must remain bound to their Container Apps with valid certificates. The `*.azurecontainerapps.io` ingress URLs are retained as direct-access/CORS fallbacks. Because Next.js inlines `NEXT_PUBLIC_*` values during image builds, rerun the deployment build after changing these mappings.

Use the environment-specific entrypoints when deploying:

- Development check: `deploy/azure/deploy-azure-development.ps1` or `deploy/azure/deploy-azure-development.sh`. Defaults to a separate `rg-therapysculpt-dev-uaenorth` resource group and dev resource names; public navigation points to the generated ACA ingress URLs so the team can validate before promotion. Override `THERAPYSCULPT_DEV_*` values if a globally unique name is unavailable.
- Public production: `deploy/azure/deploy-azure-production.ps1` or `deploy/azure/deploy-azure-production.sh`. Defaults to the production resource names and `.tech` custom domains shown above. The PowerShell entrypoint accepts `-Public*Url` parameters; the Bash entrypoint accepts the matching `NEXT_PUBLIC_*` environment variables.

Both entrypoints call the full deployment pipeline, including database schema push. Review resource group, database, and credentials before running; the development and production resource defaults are intentionally separate. The development endpoint URLs are printed after deployment and should be tested before running the production entrypoint.

## 3. Azure Container Apps deployment

Prerequisites:

1. Azure CLI authenticated to the intended subscription and permission to create resources in `uaenorth`.
2. Docker running locally for the existing scripts.
3. A strong `POSTGRES_ADMIN_PASSWORD` supplied through your environment or interactive prompt; never put it in source control.
4. Approval for Azure resource costs and network/database firewall settings.
5. A reviewed, reviewed-backup and rollback plan.

Run one of the existing scripts from the repository root:

```bash
# Bash
POSTGRES_ADMIN_PASSWORD='<your-strong-secret>' ./deploy/azure/deploy-azure.sh
```

```powershell
# PowerShell; prompts if POSTGRES_ADMIN_PASSWORD is not set
.\deploy\azure\deploy-azure.ps1 -Location "uaenorth"
```

The scripts provision infrastructure and build images with the public API, Patient, Clinician, Admin, and corporate URLs. They restrict API CORS to the three public portals and package the Expo companion at the Patient app's `/mobile/` route. Inspect the resolved public URLs after deployment rather than relying on hard-coded FQDNs in older documentation.

### Database deployment caution

The existing scripts attempt Prisma migration deployment and may fall back to `db push`. There is no checked-in production migration history yet. Review the schema and establish an approved migration/backup process before calling this production-ready. Seed only synthetic data into an evaluation environment.

## 4. Post-deployment checks

```bash
curl -fsS "https://<api-host>/health"
curl -fsS "https://<api-host>/demo/summary"
curl -fsS "https://<patient-host>/en/corporate"
curl -fsS "https://<patient-host>/mobile/"
curl -fsS "https://<clinician-host>/en/triage-board"
curl -fsS "https://<admin-host>/en/audit-ledger"
```

Then test every header link, the six-step jury journey, mobile content, the 96-patient queue, and audit-chain verification. The API summary should report 100 users, 96 patients, 193 audit events, and 24 patients per care tier.

## 5. Boundaries before clinical production

- Demo persona links are navigation, **not authentication**. Add production identity, sessions, authorization, and access control before exposing sensitive data.
- Camera readings, wearable histories, patient records, fairness metrics, and audit examples are synthetic.
- No live nurse/video dispatch, production ABDM/HIE connection, or persistent WORM audit ledger is configured.
- Native iOS/Android device builds remain separately untested.
- The Expo web companion is not the full native patient application.
- Clinical, legal, privacy, security, emergency-routing, and UAE localization reviews are required.
