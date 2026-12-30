<div align="center">
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" width="48" height="48" alt="TypeScript" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" width="48" height="48" alt="Next.js" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastify/fastify-original.svg" width="48" height="48" alt="Fastify" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/expo/expo-original.svg" width="48" height="48" alt="Expo" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg" width="48" height="48" alt="Azure" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" width="48" height="48" alt="PostgreSQL" />

  <h1 align="center">TherapySculpt</h1>
  <p align="center">
    <b>BUILD 2036 · Health, Longevity & Biotechnology</b>
  </p>
</div>

---

<div align="center">

| | |
|:---|:---|
| **Project** | TherapySculpt |
| **Version** | 2026-12-03 (BUILD 2036) |
| **Status** | Challenge / Demo Scaffold |
| **Classification** | Not production-approved |
| **Deployment Baseline** | India — AWS `ap-south-1` single-host (self-hosted Postgres/Redis, $0 database); Azure `uaenorth` scaffold retained below |
| **Package Manager** | pnpm 9+ |
| **Node** | 20+ |

</div>

---

## 🆕 Latest state — 2026-12-30 (India target, AWS single-host)

> **What changed:** the platform now targets **India** (not the UAE) and deploys to
> **AWS `ap-south-1` (Mumbai)** on a **single EC2 host**, keeping the **database
> cost at $0** by self-hosting PostgreSQL + Redis in Docker (no Amazon RDS /
> ElastiCache). All cloud-provider deployment files are consolidated under `deploy/`.

| Item | Current |
|---|---|
| **Target market / region** | India — AWS `ap-south-1` (Mumbai) |
| **Hosting model** | One EC2 (`t4g`) running Docker Compose; Caddy provides TLS |
| **Database / cache** | Self-hosted `postgres` + `redis` containers → **$0** |
| **Corporate site** | `https://therapysculpt.in` (`apps/web-corporate`, port 3004) |
| **Product portals** | `patient.` / `clinician.` / `admin.` / `api.therapysculpt.tech` |
| **Deployment files** | `deploy/aws/` (AWS), `deploy/azure/` (Azure) — see [`deploy/README.md`](deploy/README.md) |
| **Crisis routing** | India default — 112 / Tele-MANAS 14416 |

- Navigation fix: `web-admin` and `web-clinician` now resolve portal links via
  `getDemoAppUrls()` / `getCorporateUrl()` (single source in `packages/ui-kit`),
  so local/Docker/cloud links stay consistent.
- Local Docker preview ports: **3000 / 3001 / 3002**; corporate dev port **3004**.

See **[`docs/setup/aws-deployment.md`](docs/setup/aws-deployment.md)** for the full AWS runbook.

> **Current context:** [`docs/AI_MASTER_CONTEXT.md`](docs/AI_MASTER_CONTEXT.md) is the source of truth for workspace topology, intended subdomains, clinical/security boundaries, verification status, and roadmap. Dated deployment URLs, test counts, and region-specific statements below are historical snapshots; verify them before relying on live status.

---

## 🏥 About TherapySculpt

TherapySculpt is a preventive-care and stepped-care demonstration platform built as a **pnpm/Turborepo monorepo**. It is designed to bridge the screening-to-care gap with deterministic clinical scoring, regional crisis routing, consent-governed data sharing, and verifiable audit logging for jury evaluation and hackathon demonstration.

### What the platform includes

| Surface | Purpose |
|---|---|
| **Patient Portal** (`apps/web-patient`) | Calm-mind, self-screening, safety plan, consent, appointments |
| **Clinician Portal** (`apps/web-clinician`) | Triage board, consultations, comorbidity brief, Malaffi/FHIR sync |
| **Governance Portal** (`apps/web-admin`) | Audit ledger, fairness KPIs |
| **Corporate Website** (`apps/web-corporate`) | Next.js 15 marketing site for hospitals, clinics, and enterprise buyers — solutions, science, architecture, pricing, demo booking, ROI calculator |
| **Mobile Companion** (`apps/mobile-patient`) | Expo React Native shell for daily check-ins & offline safety-plan access |
| **API Server** (`apps/api-server`) | Fastify entrypoint with deterministic screening behavior |
| **Worker Services** (`services/*`) | Scoring, crisis dispatch, Malaffi sync entrypoints |
| **Clinical Core** (`packages/clinical-core`) | Pure TypeScript scoring engine — no LLM, no network, no probabilistic risk |

---

## ⚠️ Important Disclaimer

> This repository describes a **challenge/demo implementation**. It is **not** a clinical validation report, legal certification, security attestation, or production-readiness approval.<br>
> Before use with real people or health data, obtain review from licensed clinicians, UAE legal/privacy specialists, security engineers, data-protection officers, and the deployment team.

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** 20+
- **pnpm** 9+
- **Docker** (optional, for containerized demo)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/GDharmik9/TherapySculpt.git
cd TherapySculpt

# 2. Install dependencies
pnpm install --frozen-lockfile

# 3. Configure environment
cp .env.example .env
# Edit .env with your deployment-specific values

# 4. Run clinical safety tests
pnpm test:clinical

# 5. Build all workspaces
pnpm build
```

### Development

```bash
# Start all portals and API in development mode
pnpm dev

# Individual workspaces
pnpm --dir apps/web-patient dev       # Patient — port 3000
pnpm --dir apps/web-clinician dev     # Clinician — port 3101
pnpm --dir apps/web-admin dev         # Governance — port 3103
pnpm --dir apps/web-corporate dev     # Corporate website — port 3004
pnpm --dir apps/api-server exec tsx src/main.ts  # API — port 4000
```

### Demo Dataset

```bash
# Start PostgreSQL and seed 100 synthetic users
docker compose up -d postgres
pnpm --dir packages/demo-data run build
pnpm --dir packages/database run db:push
pnpm --dir packages/database run db:seed

# Verify demo data
curl http://localhost:4000/demo/summary
```

**Demo dataset:** 100 users (96 patients + 4 staff), 193 audit events, 24 patients per care tier.

---

## 📦 Workspace Architecture

```
TherapySculpt/
├── apps/                         # Application entrypoints
│   ├── web-patient/              # Next.js 15 PWA — Patient portal
│   ├── web-clinician/            # Next.js 15 — Clinician workstation
│   ├── web-admin/                # Next.js 15 — Governance admin
│   ├── web-corporate/            # Next.js 15 — Corporate marketing site (port 3004)
│   ├── api-server/               # Fastify API gateway
│   └── mobile-patient/           # Expo React Native patient shell
├── packages/                     # Shared libraries
│   ├── clinical-core/            # Deterministic scoring & crisis engine
│   ├── contracts/                # Zod DTOs & shared types
│   ├── database/                 # Prisma schema + demo repository
│   ├── demo-data/                # 100-user synthetic dataset generator
│   ├── fhir-models/              # HL7 FHIR R4 interfaces + bundler
│   ├── therapy-content/          # CBT chapters, breathing pacers
│   └── ui-kit/                   # Shared UI primitives + header
├── services/                     # Worker entrypoints
│   ├── worker-scoring/
│   ├── worker-crisis-dispatch/
│   └── worker-malaffi-sync/
├── docs/                         # Documentation
│   ├── README.md
│   ├── implementation-summary.md
│   ├── jury-demo-guide.md
│   ├── architecture/             # HLD, LLD, design principles
│   ├── frontend/                 # Frontend conventions
│   ├── backend/                  # API & service guidance
│   ├── data/                     # Data, consent, audit, FHIR
│   ├── setup/                    # Local setup & environment
│   ├── cloud/                    # Azure UAE deployment
│   ├── security/                 # Compliance & threat model
│   ├── operations/               # Runbooks & observability
│   ├── decisions/                # ADRs
│   ├── requirements/             # Traceability matrices
│   ├── not-using/                # Deferred capabilities
│   └── archive/                  # Historical material
└── scripts/                      # Deployment & validation scripts
```

---

## 🔒 Clinical Safety Features

| Feature | Description |
|---|---|
| **Gate 2 Crisis Guard** | PHQ-9 Q9 > 0 or bilingual acute-crisis pattern → `TIER_4`, `criticalFlag: true`, navigation locked |
| **Emergency Routing** | UAE 999, regional emergency numbers, Safety Plan Step 6 |
| **15-Minute SLA** | Human triage-dispatch responsibility for critical flags |
| **Deterministic Scoring** | PHQ-2, PHQ-9, GAD-7, SCOFF — no LLM, no interpolation |
| **Safety Plan** | Six-step Stanley-Brown model, bilingual |
| **Employer Firewall** | HR/insurer roles blocked from clinical data access |
| **Consent Tiers** | Revocable Tier A/B/C consent model |

---

## ☁️ Deployment

### Docker Demo Preview

```bash
docker compose up -d --build postgres redis api-server web-patient web-clinician web-admin
docker compose exec api-server pnpm --dir packages/database run db:push
docker compose exec api-server pnpm --dir packages/database run db:seed
```

### Azure Container Apps (UAE North)

Azure Container Apps deployment in the `TherapySculpt` resource group (`uaenorth` region):

| Service | URL |
|---|---|
| Patient | `https://ca-web-patient.icybeach-2e3d539b.uaenorth.azurecontainerapps.io` |
| Clinician | `https://ca-web-clinician.icybeach-2e3d539b.uaenorth.azurecontainerapps.io` |
| Admin | `https://ca-web-admin.icybeach-2e3d539b.uaenorth.azurecontainerapps.io` |
| Corporate | `https://ca-web-corporate.icybeach-2e3d539b.uaenorth.azurecontainerapps.io` |
| API | `https://ca-api-server.icybeach-2e3d539b.uaenorth.azurecontainerapps.io` |

The listed Azure ingress addresses are a **historical deployment snapshot**, not proof of current DNS or live status. Current intended public hosts are `therapysculpt.tech`, `patient.therapysculpt.tech`, `clinician.therapysculpt.tech`, `admin.therapysculpt.tech`, and `api.therapysculpt.tech`; see [`docs/setup/environment-reference.md`](docs/setup/environment-reference.md) and [`docs/AI_MASTER_CONTEXT.md`](docs/AI_MASTER_CONTEXT.md). See the Azure guides for region-specific deployment details.

---

## 📊 Testing & Verification

| Check | Result |
|---|---|
| Clinical-core tests | 37/37 passed |
| Healthspan-resilience tests | 15/15 passed |
| FHIR document-bundle tests | 4/4 passed |
| Audit-chain tests | 3/3 passed |
| Demo-data tests | 15/15 passed |
| Turborepo test tasks | 11/11 passed |
| Turborepo build tasks | 15/15 passed |
| Docker images | 5 built successfully |

---

## 📚 Documentation

| Document | Purpose |
|---|---|
| [Jury Demo Guide](docs/jury-demo-guide.md) | Live portal URLs, demo dataset, six-step walkthrough |
| [Implementation Summary](docs/implementation-summary.md) | Consolidated implementation history & architecture |
| [Local Development](docs/setup/local-development.md) | Workspace setup & development commands |
| [Demo Deployment](docs/setup/demo-deployment.md) | Docker preview & Azure Container Apps |
| [Azure Hosting Guide](docs/cloud/AZURE_HOSTING_GUIDE.md) | Enterprise Azure UAE North operations |
| [Security & Compliance](docs/security/compliance.md) | Compliance posture |
| [Threat Model](docs/security/threat-model.md) | Threat analysis & controls |
| [Runbooks](docs/operations/runbooks.md) | Operational procedures |
| [ADRs](docs/decisions/) | Architecture decision records |

---

## 🛡️ Governance & Preservation

The repository follows the mandatory cycle:

> **inspect → plan → additive change → test → docs → review**

**Preservation thumb rule:** Never remove existing code, documentation, configuration, or features. If something is superseded:

1. Keep it in place where safe, or move/copy to `docs/archive/` only after explicit approval.
2. Add a dated note explaining what was superseded and why.
3. Do not silently overwrite user changes.

---

## 🤝 Contributing

1. Follow the inspection → planning → additive change → testing → documentation → review cycle.
2. Add tests for all new functionality.
3. Run `pnpm build` and `pnpm test` before submitting changes.
4. Update documentation for any user-facing change.
5. Obtain clinical/legal/security review for changes affecting safety or compliance boundaries.

---

## 📄 License & Attribution

TherapySculpt is a challenge/demo implementation. All rights reserved by the TherapySculpt Engineering team.

---

<div align="center">
  <p>Built with <b>TypeScript</b>, <b>Next.js</b>, <b>Fastify</b>, <b>Expo</b>, <b>Prisma</b>, and <b>Turborepo</b>.</p>
  <p><i>For evaluation and demonstration purposes only. Not for clinical production use.</i></p>
</div>