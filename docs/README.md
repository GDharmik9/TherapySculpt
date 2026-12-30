# TherapySculpt Documentation

| | |
|---|---|
| **Status** | Active |
| **Version** | 2026-11-30 (BUILD 2036) |
| **Owner** | TherapySculpt Engineering |
| **Classification** | Demo / Challenge Implementation |

---

## Latest — 2026-12-30

- Target market is now **India**; production runs on **AWS `ap-south-1`** (single
  EC2, self-hosted Postgres + Redis → **$0 database**). Runbook:
  **[`setup/aws-deployment.md`](setup/aws-deployment.md)**.
- All provider deployment files are consolidated in **[`../deploy/`](../deploy/)**
  (`deploy/aws/`, `deploy/azure/`).
- Azure/UAE material is retained below and under `cloud/` as the previous baseline.

---

## Overview

TherapySculpt is a preventive-care and stepped-care demonstration platform built as a pnpm/Turborepo monorepo. It provides deterministic clinical scoring, regional crisis routing, consent-governed data sharing, and verifiable audit logging for jury evaluation and hackathon demonstration.

**Important:** These documents describe a challenge/demo implementation. They are not clinical validation reports, legal certifications, security attestations, or production-readiness approvals.

## Start Here

| Document | Purpose |
|---|---|
| **[AI Master Context](AI_MASTER_CONTEXT.md)** | Current canonical architecture, workspace map, clinical/security guardrails, verified status, roadmap, and token-saving agent workflow |
| **[Jury Demo Guide](jury-demo-guide.md)** | Live portal URLs, corporate website, 100-user dataset, mobile preview, and six-step demonstration script |
| **[Implementation Summary](implementation-summary.md)** | Consolidated implementation history, architecture, limitations, and verification evidence |
| **[Local Development](setup/local-development.md)** | Workspace setup, environment configuration, and development commands |
| **[Demo Deployment Guide](setup/demo-deployment.md)** | Docker preview, Azure Container Apps preparation, environment configuration, and production boundaries |
| **[AWS Deployment](setup/aws-deployment.md)** | India single-host AWS runbook (`ap-south-1`, self-hosted DB, $0 database) |

## Documentation Structure

| Area | Purpose |
|---|---|
| `architecture/` | High-level and low-level system design |
| `frontend/` | Patient, clinician, and admin frontend conventions |
| `backend/` | API server and worker service guidance |
| `data/` | Data models, consent, audit, and FHIR guidance |
| `setup/` | Local setup and environment reference |
| `cloud/` | UAE deployment planning and Azure checklist |
| `security/` | Compliance posture and threat model |
| `operations/` | Runbooks and observability guidance |
| `decisions/` | Architecture decision records (ADRs) |
| `requirements/` | Coverage and historical-requirement traceability |
| `not-using/` | Deliberately deferred capabilities |
| `archive/` | Historical planning, superseded documents, and generated artifacts |

## Archive Policy

Superseded material is retained rather than deleted. Historical mission prompts, planning notes, and phase instructions are in [`archive/historical-planning/`](archive/historical-planning/); they are historical context, not current requirements or completion evidence. See [`archive/README.md`](archive/README.md) for provenance.

For the current jury demo, begin at **http://localhost:3000/en/corporate** or follow the [jury demo guide](jury-demo-guide.md).
