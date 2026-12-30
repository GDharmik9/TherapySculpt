## Latest — 2026-12-30 (India / AWS single-host)

Deployment now targets **AWS `ap-south-1` (Mumbai, India)** on a single EC2 host
with **self-hosted PostgreSQL + Redis → $0 database cost**. All provider files
live under [`../../deploy/`](../../deploy/).

- AWS env template: [`../../deploy/aws/.env.aws.example`](../../deploy/aws/.env.aws.example)
- AWS runbook: [`aws-deployment.md`](aws-deployment.md)
- Public hosts: corporate `therapysculpt.in`; product `patient.`/`clinician.`/`admin.`/`api.therapysculpt.tech`

The Azure/UAE tables below are retained as the previous baseline.

---

## Current public application URL variables

| Variable | Local development default | Docker preview default | Azure public-domain value |
|---|---|---|---|
| `NEXT_PUBLIC_PATIENT_APP_URL` | `http://localhost:3000` | `http://localhost:3000` | `https://patient.therapysculpt.tech` |
| `NEXT_PUBLIC_CLINICIAN_APP_URL` | `http://localhost:3101` | `http://localhost:3001` | `https://clinician.therapysculpt.tech` |
| `NEXT_PUBLIC_ADMIN_APP_URL` | `http://localhost:3103` | `http://localhost:3002` | `https://admin.therapysculpt.tech` |
| `NEXT_PUBLIC_CORPORATE_URL` | Corporate app root | `http://localhost:3004` | `https://therapysculpt.tech` |
| `NEXT_PUBLIC_API_URL` | `http://localhost:4000` | `http://localhost:4000` | `https://api.therapysculpt.tech` |
| `NEXT_PUBLIC_MOBILE_PREVIEW_URL` | `/mobile/` | `/mobile/` | `/mobile/` |

`NEXT_PUBLIC_*` values are compiled into Next.js output; changing them requires an image rebuild. `CORS_ALLOWED_ORIGINS` must list browser-facing portal origins, not internal Docker names. `DATABASE_URL` enables PostgreSQL; without it the demo intentionally uses deterministic offline data.

The Azure deployment scripts use the custom-domain values above for browser-facing links and retain the generated `*.azurecontainerapps.io` origins for direct ingress/CORS fallback. Override the `Public*Url` PowerShell parameters or matching `NEXT_PUBLIC_*` environment variables when deploying to another domain.
### Shared application infrastructure (2026-11-30)

- Patient (**3000**), Clinician (**3101**), Governance (**3103**), API (**4000**); Docker uses **3000/3001/3002**.
- `packages/ui-kit/src/demo-urls.ts` centralizes public URLs; Patient hosts `/en/corporate` and Expo web at `/mobile/`.
- Prisma/PostgreSQL provides persistence; `packages/demo-data` provides deterministic offline fallback.
- Clinical scoring/crisis decisions remain deterministic; demo links are not authentication.

---

## Previous version

_Preserved original content from before the 2026-11-30 infrastructure documentation update._

# Environment reference

- `DATABASE_URL`: PostgreSQL connection for a reviewed non-production environment.
- `APP_REGION`: approved UAE deployment region, expected to be `uaenorth` in this scaffold.
- `NODE_ENV`: local/test/deployment environment marker.

Values are placeholders only. Secrets belong in an approved secret store. Do not add real patient identifiers, credentials, or external facility contacts to this repository.