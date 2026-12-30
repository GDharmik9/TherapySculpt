# TherapySculpt — Deployment & Operations Guide

## Latest — 2026-12-30 (India / AWS; `deploy/` consolidation)

- Active deployment target: **AWS `ap-south-1` (India)** — single EC2 host with
  self-hosted PostgreSQL + Redis (**$0 database cost**). Runbook:
  [`setup/aws-deployment.md`](setup/aws-deployment.md).
- All cloud-provider files consolidated under [`../deploy/`](../deploy/); Azure
  scripts moved from `scripts/` to [`../deploy/azure/`](../deploy/azure/).
- The Azure/UAE sections below are retained as the previous baseline.

---

**Version:** 1.0 (BUILD 2036)  
**Region:** UAE North (uaenorth)  
**Compliance:** UAE Federal Law No. 2 of 2019 (Art. 13), DoH ADHICS v2  
**Stack:** pnpm 9 / Turborepo 2 / Node ≥20 / Next.js 15 App Router / Fastify 5 / PostgreSQL 16 / Azure Container Apps

---

## 1. Architecture Overview

TherapySculpt is a Turborepo monorepo composed of independently deployable workspaces. Each web application is a standalone Next.js 15 App Router project with `output: 'standalone'`, containerized with Docker, and orchestrated locally via Docker Compose or in production via Azure Container Apps.

### Domain Topology

| Workspace | Package Name | Local Port | Docker Host Port | Production Custom Domain | Responsibility |
|-----------|-------------|------------|------------------|--------------------------|----------------|
| `apps/web-patient` | `@therapy-sculpt/web-patient` | 3000 | 3000 | `https://patient.therapysculpt.tech` | Localized patient portal, check-ins, safety plan, consent |
| `apps/web-corporate` | `@therapy-sculpt/web-corporate` | 3004 | 3004 | `https://therapysculpt.tech` | Corporate marketing, solutions, pricing/ROI, demo launcher |
| `apps/web-clinician` | `@therapy-sculpt/web-clinician` | 3101 | 3001 | `https://clinician.therapysculpt.tech` | Triage, 15-minute SLA UI, comorbidity brief, FHIR preview |
| `apps/web-admin` | `@therapy-sculpt/web-admin` | 3103 | 3002 | `https://admin.therapysculpt.tech` | Governance/audit ledger, fairness KPIs |
| `apps/api-server` | `@therapy-sculpt/api-server` | 4000 | 4000 | `https://api.therapysculpt.tech` | Fastify backend, screening APIs, role checks |

> Docker maps container-internal port `3000` to distinct host ports for clinician (`3001`) and admin (`3002`) so all four web apps run simultaneously on localhost.

---

## 2. Environment Variables

All `NEXT_PUBLIC_*` values are **build-time constants** baked into the Next.js image during `next build`. Changing them requires rebuilding and redeploying the container image.

### Required Variables

| Variable | Local Default | Docker Default | Azure Production |
|----------|--------------|----------------|------------------|
| `NODE_ENV` | `development` | `production` | `production` |
| `PORT` | per-app dev script | per-app compose | per-app container app |
| `HOST` / `HOSTNAME` | `0.0.0.0` | `0.0.0.0` | `0.0.0.0` |
| `UAE_REGION` | `uaenorth` | `uaenorth` | `uaenorth` |
| `DATABASE_URL` | `postgresql://tsadmin:ts_secure_pass_2026@localhost:5432/therapysculpt?sslmode=disable` | compose service `postgres` | Azure PostgreSQL Flexible Server (SSL required) |
| `REDIS_URL` | `redis://localhost:6379` | compose service `redis` | Azure Managed Redis (TLS, port 10000) |
| `NEXT_PUBLIC_PATIENT_APP_URL` | `http://localhost:3000` | `http://localhost:3000` | `https://patient.therapysculpt.tech` |
| `NEXT_PUBLIC_CLINICIAN_APP_URL` | `http://localhost:3101` | `http://localhost:3001` | `https://clinician.therapysculpt.tech` |
| `NEXT_PUBLIC_ADMIN_APP_URL` | `http://localhost:3103` | `http://localhost:3002` | `https://admin.therapysculpt.tech` |
| `NEXT_PUBLIC_CORPORATE_URL` | `http://localhost:3004` | `http://localhost:3004` | `https://therapysculpt.tech` |
| `NEXT_PUBLIC_API_URL` | `http://localhost:4000` | `http://localhost:4000` | `https://api.therapysculpt.tech` |
| `NEXT_PUBLIC_UAE_REGION` | `uaenorth` | `uaenorth` | `uaenorth` |
| `NEXT_TELEMETRY_DISABLED` | `1` | `1` | `1` |
| `CORS_ALLOWED_ORIGINS` | all localhost origins | all localhost origins | all production custom domains |

### Local Environment File

From the repository root:

```powershell
Copy-Item .env.example .env
```

Edit `.env` to match your local ports if you deviate from defaults. Docker Compose reads `.env` automatically.

---

## 3. URL Routing & Cross-App Navigation

Cross-app navigation is **not** performed with relative links between containers. It is driven entirely by `NEXT_PUBLIC_*_APP_URL` environment variables:

1. Deploy scripts pass these as Docker `--build-arg` values at image-build time.
2. Next.js inlines them into the standalone build output.
3. At runtime, `apps/web-corporate/src/lib/portals.ts` reads `process.env.NEXT_PUBLIC_*_APP_URL` and renders links to patient, clinician, admin, and corporate portals.

### Correct Wiring (verified)

**Corporate `portals.ts`:**
```ts
export const portalUrls = {
  patient: process.env.NEXT_PUBLIC_PATIENT_APP_URL ?? 'https://patient.therapysculpt.tech',
  clinician: process.env.NEXT_PUBLIC_CLINICIAN_APP_URL ?? 'https://clinician.therapysculpt.tech',
  admin: process.env.NEXT_PUBLIC_ADMIN_APP_URL ?? 'https://admin.therapysculpt.tech',
} as const;
```

> **Critical:** Variable names must end in `_APP_URL`. Older references such as `NEXT_PUBLIC_PATIENT_URL` (missing `APP`) were corrected because they caused Docker build args to be ignored and links to fall back to production domains.

---

## 4. Local Development (without Docker)

Run each workspace in its own terminal. Set `PORT` explicitly to avoid collisions.

### Prerequisites

- Node.js ≥20
- pnpm ≥9
- PostgreSQL 16 (local) and Redis 7 (local) — or use Docker Compose for infra only

### Commands

```powershell
# Terminal 1 — API Server (port 4000)
$env:PORT=4000; pnpm --filter @therapy-sculpt/api-server dev

# Terminal 2 — Patient Portal (port 3000)
$env:PORT=3000; pnpm --filter @therapy-sculpt/web-patient dev

# Terminal 3 — Corporate Website (port 3004)
$env:PORT=3004; pnpm --filter @therapy-sculpt/web-corporate dev

# Terminal 4 — Clinician Portal (port 3001)
$env:PORT=3001; pnpm --filter @therapy-sculpt/web-clinician dev

# Terminal 5 — Admin Portal (port 3002)
$env:PORT=3002; pnpm --filter @therapy-sculpt/web-admin dev
```

### Local URLs

| App | URL |
|-----|-----|
| Corporate | http://localhost:3004 |
| Patient | http://localhost:3000 |
| Clinician | http://localhost:3001 |
| Admin | http://localhost:3002 |
| API Health | http://localhost:4000/health |

> If a port is already occupied, choose another free port and update `PORT` accordingly. Next.js no longer hardcodes `-p <PORT>` in dev scripts, so it respects the `PORT` environment variable.

---

## 5. Local Docker (Docker Compose)

This is the recommended way to run the full stack locally, including PostgreSQL, Redis, API, and all four web apps.

### 5.1 Prepare Environment

```powershell
# From repository root
Copy-Item .env.example .env
# Edit .env if you need non-default ports
```

### 5.2 Build All Images

```powershell
docker-compose build
```

This builds `api-server`, `web-patient`, `web-corporate`, `web-clinician`, `web-admin`, and the three worker images.

### 5.3 Start the Stack

```powershell
docker-compose up -d
```

### 5.4 Verify Running Containers

```powershell
docker-compose ps
```

Expected output:

| Container | Ports |
|-----------|-------|
| ts-postgres | 5432 |
| ts-redis | 6379 |
| ts-api-server | 4000 |
| ts-web-patient | 3000 |
| ts-web-corporate | 3004 |
| ts-web-clinician | 3001 |
| ts-web-admin | 3002 |

### 5.5 View Logs

```powershell
# All services
docker-compose logs -f

# Single service
docker-compose logs -f ts-web-corporate
```

### 5.6 Stop and Clean Up

```powershell
# Stop and remove containers
docker-compose down

# Stop, remove containers, and delete PostgreSQL/Redis volumes (fresh data next time)
docker-compose down -v
```

### 5.7 Rebuild a Single Service

```powershell
docker-compose up -d --build web-corporate
```

---

## 6. Azure Deployment (Production)

TherapySculpt deploys to **Azure Container Apps** in **UAE North (uaenorth)** via PowerShell (`deploy-azure.ps1`) or Bash (`deploy-azure.sh`). Entry points:

- `deploy/azure/deploy-azure-production.ps1` / `deploy-azure-production.sh` — public custom domains
- `deploy/azure/deploy-azure-development.ps1` / `deploy-azure-development.sh` — isolated dev using ACA ingress URLs

### 6.1 Prerequisites

- Azure CLI (`az`) installed and authenticated (`az login`)
- Docker installed and running
- `POSTGRES_ADMIN_PASSWORD` set in environment or provided at prompt
- Target subscription selected

### 6.2 Production Deployment (PowerShell)

```powershell
# Set required secret
$env:POSTGRES_ADMIN_PASSWORD = "<strong-password>"

# Deploy production with custom domains
.\deploy\azure\deploy-azure-production.ps1 `
    -Location uaenorth `
    -ResourceGroup "TherapySculpt" `
    -PublicApiUrl "https://api.therapysculpt.tech" `
    -PublicPatientUrl "https://patient.therapysculpt.tech" `
    -PublicClinicianUrl "https://clinician.therapysculpt.tech" `
    -PublicAdminUrl "https://admin.therapysculpt.tech" `
    -PublicCorporateUrl "https://therapysculpt.tech"
```

### 6.3 Production Deployment (Bash)

```bash
export POSTGRES_ADMIN_PASSWORD="<strong-password>"

./deploy/azure/deploy-azure-production.sh
```

### 6.4 What the Deployment Script Does

1. Provisions Azure Container Registry (ACR)
2. Provisions PostgreSQL 16 Flexible Server with SSL enforced
3. Provisions Azure Managed Redis (TLS 1.2, port 10000)
4. Runs Prisma migrations against Azure PostgreSQL
5. Creates Azure Container Apps Environment + Log Analytics
6. Builds and pushes Docker images to ACR:
   - `api-server`
   - `web-patient`
   - `web-corporate` **(separate corporate app)**
   - `web-clinician`
   - `web-admin`
7. Deploys Container Apps with external ingress and bound custom domains
8. Sets `CORS_ALLOWED_ORIGINS` to all production custom domains

### 6.5 Production Endpoints

| Service | Container App Name | Custom Domain | ACA Ingress Fallback |
|---------|-------------------|---------------|----------------------|
| API | `ca-api-server` | `https://api.therapysculpt.tech/health` | `https://ca-api-server.<env-domain>` |
| Patient | `ca-web-patient` | `https://patient.therapysculpt.tech` | `https://ca-web-patient.<env-domain>` |
| Corporate | `ca-web-corporate` | `https://therapysculpt.tech` | `https://ca-web-corporate.<env-domain>` |
| Clinician | `ca-web-clinician` | `https://clinician.therapysculpt.tech` | `https://ca-web-clinician.<env-domain>` |
| Admin | `ca-web-admin` | `https://admin.therapysculpt.tech` | `https://ca-web-admin.<env-domain>` |

---

## 7. Port Mapping Reference

| Layer | App | Internal Container Port | Local Docker Host Port | Local Dev (`PORT` env) | Production Custom Domain |
|-------|-----|------------------------|------------------------|------------------------|--------------------------|
| API | `api-server` | 4000 | 4000 | 4000 | `https://api.therapysculpt.tech:443` |
| Web | `web-patient` | 3000 | 3000 | 3000 | `https://patient.therapysculpt.tech:443` |
| Web | `web-corporate` | 3004 | 3004 | 3004 | `https://therapysculpt.tech:443` |
| Web | `web-clinician` | 3000 | 3001 | 3101 | `https://clinician.therapysculpt.tech:443` |
| Web | `web-admin` | 3000 | 3002 | 3103 | `https://admin.therapysculpt.tech:443` |

> Container-internal port for all Next.js web apps is `3000` except corporate which runs on `3004` internally. Docker Compose maps clinician/admin host ports `3001`/`3002` to container `3000`.

---

## 8. Validation Checklist

Before relying on any deployment, run:

```powershell
# Typecheck all apps
pnpm --filter @therapy-sculpt/web-corporate typecheck
pnpm --filter @therapy-sculpt/web-patient typecheck
pnpm --filter @therapy-sculpt/web-clinician typecheck
pnpm --filter @therapy-sculpt/web-admin typecheck
pnpm --filter @therapy-sculpt/api-server typecheck

# Build corporate locally
pnpm --filter @therapy-sculpt/web-corporate build

# Validate docker-compose syntax
bash -n deploy/azure/deploy-azure.sh

# Verify local Docker stack
docker-compose ps
# Open: http://localhost:3004 -> confirm footer links point to localhost:3000/3001/3002
```

---

## 9. Troubleshooting

| Symptom | Likely Cause | Fix |
|---------|--------------|-----|
| `EADDRINUSE: address already in use :::3004` | Port 3004 occupied | Change `$env:PORT` to a free port, or stop the conflicting process |
| Corporate links point to `therapysculpt.tech` on localhost | `NEXT_PUBLIC_PATIENT_URL` used instead of `NEXT_PUBLIC_PATIENT_APP_URL` | Use `_APP_URL` suffix everywhere; rebuild image |
| Links break after changing `.env` | `NEXT_PUBLIC_*` are build-time, not runtime | Run `docker-compose build` again, then `up -d` |
| `web-corporate` missing from Azure | Not in deploy scripts | `ca-web-corporate` Container App added to `deploy-azure.ps1` and `deploy-azure.sh` |
| Corporate URL defaults to `/en/corporate` | Old patient route | Defaults corrected to `https://therapysculpt.tech` (root domain) |

---

## 10. File Summary

| File | Purpose |
|------|---------|
| `apps/web-corporate/Dockerfile` | Production Dockerfile for corporate app (standalone output, port 3004) |
| `apps/web-corporate/package.json` | Dev script (`next dev`, respects `PORT` env var) |
| `apps/web-corporate/src/lib/portals.ts` | Cross-app URL helpers (fixed to `_APP_URL` env vars) |
| `docker-compose.yml` | Local multi-service orchestration including `web-corporate` |
| `.env.example` | Local environment variable template |
| `deploy/azure/deploy-azure.ps1` / `deploy-azure.sh` | Azure infra provisioning + image build/push + Container Apps deploy (includes corporate) |
| `deploy/azure/deploy-azure-production.ps1` / `deploy-azure-production.sh` | Production entrypoint with custom domains |
| `docs/setup/environment-reference.md` | Environment variable reference table |

---

> **Security & Compliance Notice:** This scaffold is a demo/evaluation implementation. Real production deployment requires separate clinical, legal, privacy, security, and regulatory review before handling real patient data. Do not commit real secrets, patient identifiers, or credentials to this repository.


Yes — **this is exactly the password issue.**

The error `P1000: Authentication failed against database server, the provided database credentials for \`tsadmin\` are not valid` means:

- The PostgreSQL server `psql-therapysculpt-uaenorth` **already exists** from a prior deployment
- The password you're providing via `$env:POSTGRES_ADMIN_PASSWORD` does **not match** what was set when that server was originally created
- The deploy script is idempotent (it reuses existing resources), so it skips server creation and tries to connect with your password — which fails

---

## Fix Options

### Option A: Reset the PostgreSQL admin password (recommended — keeps existing data)

Run this in PowerShell, then re-deploy with the new password:

```powershell
# Reset the admin password on the existing server
az postgres flexible-server update `
    --name psql-therapysculpt-uaenorth `
    --resource-group "TherapySculpt" `
    --admin-password "<NEW_STRONG_PASSWORD_HERE>"

# Then re-run deployment with the new password
$env:POSTGRES_ADMIN_PASSWORD = Read-Host "Enter the new PostgreSQL password" -AsSecureString
$env:POSTGRES_ADMIN_PASSWORD = [System.Runtime.InteropServices.Marshal]::PtrToStringAuto([System.Runtime.InteropServices.Marshal]::SecureStringToBSTR($env:POSTGRES_ADMIN_PASSWORD))

.\deploy\azure\deploy-azure.ps1 -Location "uaenorth" -ResourceGroup "TherapySculpt"
```

### Option B: Delete and recreate the PostgreSQL server (destructive — loses all data)

```powershell
az postgres flexible-server delete `
    --name psql-therapysculpt-uaenorth `
    --resource-group "TherapySculpt" `
    --yes

# Then re-run deployment with a fresh password
.\deploy\azure\deploy-azure.ps1 -Location "uaenorth" -ResourceGroup "TherapySculpt"
```

---

## Important: Don't run the seed yet

The deployment failed at the `db:push` step (Prisma migration), so the database schema wasn't applied. Once you fix the password and the deploy script completes successfully, **then** run the seed:

```powershell
$dbHost = "psql-therapysculpt-uaenorth.postgres.database.azure.com"
$env:DATABASE_URL = "postgresql://tsadmin:$($env:POSTGRES_ADMIN_PASSWORD)@$dbHost:5432/therapysculpt?sslmode=require"

pnpm --dir packages/database run db:push
pnpm --dir packages/database run db:seed
```

---

**Bottom line:** The navigation URL fixes I made earlier are separate from this. This error is purely a PostgreSQL authentication mismatch — you need to either reset the server's admin password or recreate the server before deployment can proceed.