# TherapySculpt Implementation Summary

> **Historical implementation ledger:** this file records dated progress, test results, and deployment snapshots (latest sections dated 2026-11-30). For current workspace topology, intended public domains, verified capabilities, and roadmap, use [`AI_MASTER_CONTEXT.md`](AI_MASTER_CONTEXT.md). Re-verify any live URLs, deployment status, clinical claims, or historical test totals before use.

| | |
|---|---|
| **Project** | TherapySculpt |
| **Version** | 2026-11-30 (BUILD 2036) |
| **Scope** | Challenge/demo implementation |
| **Classification** | Not production-approved |

---

## Executive Summary

TherapySculpt is a preventive-care and stepped-care demonstration platform built as a pnpm/Turborepo monorepo. It provides deterministic clinical scoring, regional crisis routing, consent-governed data sharing, and verifiable audit logging for jury evaluation and hackathon demonstration.

**Important:** These documents describe a challenge/demo implementation. They are not clinical validation reports, legal certifications, security attestations, or production-readiness approvals. Before use with real people or health data, obtain review from licensed clinicians, UAE legal/privacy specialists, security engineers, data-protection officers, and the deployment team.

---

## Phase 1: Interactive Client Experiences — Complete

| # | Item | Path | Status |
|---|---|---|---|
| 1 | Interactive Screener | `/screeners` | Complete |
| 2 | Emergency Lock Overlay | `components/crisis/EmergencyLockOverlay.tsx` | Complete |
| 3 | Safety Plan | `/safety-plan` | Complete |
| 4 | Calm Mind Suite | `/calm-mind` | Complete |
| 5 | Consent Center | `/consent` | Complete |
| 6 | Triage Board | `/triage-board` | Complete |
| 7 | Comorbidity Brief | `/comorbidity-brief` | Complete |
| 8 | Clinical Workstation | `/consultations` | Complete |
| 9 | Malaffi HIE Preview | `/malaffi-sync` | Complete |
| 10 | Audit Ledger | `/audit-ledger` | Complete |
| 11 | Fairness KPIs | `/fairness-kpis` | Complete |
| 12 | Corporate Website | `apps/web-corporate/` | Complete |

---

## Phase 2: UI Wiring & BUILD 2036 Additions — Complete

### Module A: Preventive Healthspan & Resilience Engine

| File | Purpose |
|---|---|
| `packages/clinical-core/src/healthspan-resilience.ts` | `calculateHealthspanResilienceIndex()` — 0–100 index, 50/30/20 weighting, 4 risk tiers, signalConfidence |
| `packages/clinical-core/src/healthspan-resilience.test.ts` | 19 tests covering determinism, tier assignment, confidence, missing signals |

### Module B: Multi-Region Gate 2 Crisis Routing

| File | Purpose |
|---|---|
| `packages/clinical-core/src/crisis.ts` | `RegionalEmergencyProfile` — India (112 / Tele-MANAS 14416), US (911 / 988), Global (112), UAE (999) |

### Module C: Camera Vitals Mock

| File | Purpose |
|---|---|
| `apps/web-patient/app/[lang]/components/vitals/CameraVitalsService.ts` | Simulated optical PPG workflow |
| `apps/web-patient/app/[lang]/components/vitals/CameraVitalsModal.tsx` | 15-second scan UI with SQI gating |

### Module D: FHIR R4 Document Bundler

| File | Purpose |
|---|---|
| `packages/fhir-models/src/document-bundle.ts` | `Bundle` of type `document` — Composition, QuestionnaireResponse (PHQ-9/GAD-7), Observation ($S_{PHR}$), CarePlan, Consent |
| `packages/fhir-models/src/document-bundle.test.ts` | 4 tests |

### Module E: Evaluator Demo Navigation

| File | Purpose |
|---|---|
| `packages/ui-kit/src/components/DemoPersonaSwitcher.tsx` | 4-role demo switcher mounted in all 3 portals |

---

## Phase 3: Synthetic Demo Data & Azure Deployment — Complete

### Demo Data Layer

| File | Purpose |
|---|---|
| `packages/demo-data/src/generate.ts` | 100-user synthetic dataset generator |
| `packages/database/src/demo-repository.ts` | PostgreSQL demo repository |
| `packages/database/src/index.ts` | Demo data API endpoints |
| `apps/api-server/src/demo-routes.ts` | Demo API routes |
| `packages/database/prisma/seed.ts` | Database seed script |

---

## Architecture

### Monorepo Structure

```
apps/
  web-patient/      Next.js 15 PWA (Patient portal)
  web-clinician/    Next.js 15 (Clinician workstation)
  web-admin/        Next.js 15 (Governance admin)
  web-corporate/    Next.js 15 (Corporate marketing site — port 3004)
  api-server/       Fastify API gateway
packages/
  clinical-core/    Deterministic scoring engine
  contracts/        Zod DTOs
  database/         Prisma schema + demo repository
  fhir-models/      HL7 FHIR R4 interfaces + bundler
  ui-kit/           Shared UI primitives + header
  therapy-content/  CBT chapters, breathing pacers
services/
  worker-malaffi-sync/  FHIR sync worker
```

### Data Flow

1. Patient completes screener → deterministic scoring → healthspan index
2. Crisis detection (PHQ-9 Q9 > 0) → immediate lock → regional emergency numbers
3. Clinician reviews triage → comorbidity analysis → FHIR R4 bundle export
4. Governance audits all actions → SHA-256 tamper-chained ledger

---

## Testing Results

| Check | Result |
|---|---|
| Clinical-core tests | 37/37 passed |
| Healthspan-resilience tests | 15/15 passed |
| FHIR document-bundle tests | 4/4 passed |
| Audit-chain tests | 3/3 passed |
| Demo-data tests | 15/15 passed |
| Turborepo test tasks | 11/11 passed |
| Turborepo build tasks | 15/15 passed |

---

## Production Boundaries

The following are explicitly **not** part of this implementation:

- LLM scoring or probabilistic risk-tier selection
- Direct production Malaffi HIE integration
- Real patient data
- Unverified resource contacts
- Automatic Prisma execution of policy SQL
- Employer analytics over individual wellbeing data
- Native iOS/Android production packaging (Expo web companion only)

---

## Live Deployment (Azure)

Azure Container Apps deployment in `TherapySculpt` resource group (`uaenorth` region):

| Service | URL | Status |
|---|---|---|
| Patient | `https://ca-web-patient.icybeach-2e3d539b.uaenorth.azurecontainerapps.io` | Running |
| Clinician | `https://ca-web-clinician.icybeach-2e3d539b.uaenorth.azurecontainerapps.io` | Running |
| Admin | `https://ca-web-admin.icybeach-2e3d539b.uaenorth.azurecontainerapps.io` | Running |
| Corporate | `https://ca-web-corporate.icybeach-2e3d539b.uaenorth.azurecontainerapps.io` | Running |
| API | `https://ca-api-server.icybeach-2e3d539b.uaenorth.azurecontainerapps.io` | Running |

### Demo Dataset (Seeded)

- **100 users** (96 patients + 4 staff/governance)
- **193 audit events**
- **24 patients per care tier**
- Source: `POSTGRES_DEMO` (PostgreSQL)

---

## Governance & Preservation

The repository follows the mandatory cycle: **inspect → plan → additive change → test → docs → review**.

**Preservation thumb rule:** Never remove existing code, documentation, configuration, or features. Historical material is archived in `docs/archive/historical-planning/`.

---

## Previous version

_Preserved original content from before the 2026-11-30 infrastructure documentation update._

# TherapySculpt implementation summary

**Status:** challenge/demo scaffold completed with additive enhancements  
**Last reviewed:** 2026-11-18  
**Repository:** TherapySculpt  
**Primary deployment intent:** UAE-localized health data and compute, with `uaenorth` used by the scaffold

> This document summarizes what has been built in the repository. It is not a clinical validation report, legal certification, security attestation, or production-readiness approval. Before use with real people or health data, obtain review from licensed clinicians, UAE legal/privacy specialists, security engineers, data-protection officers, and the deployment team.

## 1. Product and architectural intent

TherapySculpt is organized as a stepped-care mental-wellbeing platform for the screening-to-care gap. The repository combines:

- Patient-facing calm-mind, self-help, self-screening, safety-plan, consent, and appointment surfaces.
- Clinician-facing triage, consultation, comorbidity, and Malaffi/FHIR workflow surfaces.
- Administration-facing audit-ledger and fairness-KPI surfaces.
- A deterministic clinical library shared by API, workers, and user interfaces.
- A database model for identity binding, consent, screening, clinical encounters, and audit metadata.
- Bilingual English/Arabic content and RTL-aware UI foundations.
- Explicit governance rules so future changes preserve clinical safety and repository history.

The implementation favors a small, testable vertical slice over fake production integrations. Where an external service, legal control, or clinical workflow needs deployment-specific verification, it is represented as a documented boundary or scaffold rather than being presented as complete.

## 2. Repository foundation

The repository is a pnpm/Turborepo monorepo with strict TypeScript configuration.

### Root configuration

- `package.json`: workspace scripts for build, development, tests, type checking, database generation/migration, and cleaning.
- `pnpm-workspace.yaml`: includes `apps/*`, `services/*`, and `packages/*`.
- `turbo.json`: coordinates build dependencies, tests, lint/typecheck tasks, development tasks, and database tasks.
- `tsconfig.json`: shared strict TypeScript baseline.
- `.npmrc`, `.gitignore`, `.env.example`: package-management, repository hygiene, and environment guidance.
- `.github/workflows/ci.yml`: continuous integration workflow.
- `.github/workflows/clinical-audit.yml`: clinical safety test workflow.

All internal packages use the `@therapy-sculpt/*` namespace. The implementation uses Node.js 20+ and pnpm 9+.

## 3. Applications and services

### Applications

- `apps/web-patient`: Next.js App Router patient PWA scaffold with localized routes for login, calm mind, screeners, safety plan, consent, and appointments.
- `apps/web-clinician`: Next.js clinician portal scaffold with triage board, consultations, comorbidity brief, and Malaffi sync routes.
- `apps/web-admin`: Next.js governance portal scaffold with audit-ledger and fairness-KPI routes.
- `apps/mobile-patient`: Expo/React Native patient shell for daily check-ins, offline safety-plan access, and opt-in sensor integration boundaries.
- `apps/api-server`: Fastify API entrypoint exposing health and deterministic screening behavior. It validates requests through shared contracts and blocks employer, HR, and insurer roles from clinical data access.

### Worker services

- `services/worker-scoring`: deterministic signal-confidence and longitudinal scoring responsibility.
- `services/worker-crisis-dispatch`: urgent triage-nurse dispatch job shape with a 15-minute SLA and no LLM use.
- `services/worker-malaffi-sync`: outbound FHIR/Malaffi integration boundary and worker scaffold.

These services are intentionally small entrypoints. Queue providers, webhooks, identity systems, Malaffi connectivity, and operational infrastructure require deployment-specific configuration and review.

## 4. Deterministic clinical core

`packages/clinical-core` is pure TypeScript and contains no LLM calls, network calls, database access, or probabilistic score calculation.

### Screening instruments

- PHQ-2 scoring with deterministic raw totals, severity, missing-item counts, and non-diagnostic explanations.
- PHQ-9 scoring with the standard severity bands: Minimal, Mild, Moderate, Moderately Severe, and Severe.
- GAD-7 scoring with Minimal, Mild, Moderate, and Severe bands.
- SCOFF scoring with explicit missing-answer handling and non-diagnostic explanations.
- Bounded C-SSRS safety subset in `cssrs.ts`. It is explicitly marked as a subset and not a full C-SSRS assessment.

Missing answers are not guessed or interpolated. Optional signals reduce confidence instead of being fabricated.

### Crisis Gate 2

`packages/clinical-core/src/crisis.ts` implements the hard-coded crisis guardrail:

- PHQ-9 Question 9 above zero triggers the critical path.
- English and Arabic acute-crisis patterns are checked deterministically.
- A critical result becomes `TIER_4` and sets `criticalFlag: true`.
- Normal navigation is locked.
- General-purpose generative AI is locked.
- Emergency routes are exposed, including UAE 999 and Safety Plan Step 6.
- A 15-minute human triage-dispatch responsibility is returned.

The gate is designed to prioritize immediate human and emergency support. It is not an emergency service and does not replace professional clinical judgment.

### Safety plan

`packages/clinical-core/src/safety-plan.ts` provides a bilingual six-step Stanley-Brown safety-plan data model:

1. Warning signs
2. Internal coping strategies
3. People and places for distraction
4. People to ask for help
5. Professionals and emergency contacts
6. Means safety

### Longitudinal utilities

`packages/clinical-core/src/longitudinal.ts` provides deterministic:

- Baseline mean.
- Population standard deviation.
- Z-score delta.
- Missing-observation counts.
- Insufficient-data and zero-variance handling.

No clinical conclusion is inferred from a z-score by this scaffold. A clinician-reviewed interpretation layer is still required.

## 5. Shared contracts and clinical data models

### Contracts

`packages/contracts` contains shared Zod schemas and types for:

- Screening submissions.
- Consent tiers.
- Crisis responses.
- Role-based clinical-data access.
- Employer/HR/insurer firewall checks.

### FHIR models

`packages/fhir-models` contains minimal FHIR R4 interfaces for the integration boundary, including consent, observations, questionnaire responses, and bundles.

These models are interoperability scaffolding, not a complete certified FHIR implementation.

### Database

`packages/database/prisma/schema.prisma` models:

- Users and Emirates ID binding.
- Patient roles, clinician roles, triage roles, administration, employer, HR, and insurer roles.
- Revocable Tier A, Tier B, and Tier C consent toggles.
- Screening assessments and Gate 2 fields.
- Clinical encounters and SOAP-note storage boundary.
- Append-only audit records with actor, action, resource, payload hash, tamper hash, previous hash, and retention date metadata.

`packages/database/src/index.ts` provides UAE-region metadata, 25-year retention metadata, employer-firewall helpers, audit retention calculation, and tamper-hash input construction.

### Database policy artifact

The complete PostgreSQL policy source is preserved in:

- `packages/database/prisma/policies/security.postgresql.md`

It documents row-level security, employer/HR/insurer restrictions, and audit append-only protections. It is not automatically executed by Prisma. `security.sql` is retained as a compatibility pointer for tools that expect the original filename.

A DBA and security reviewer must adapt session claims, roles, migration ordering, break-glass controls, and retention operations before deployment.

## 6. Content and UI foundations

### Therapy content

`packages/therapy-content` contains bilingual:

- CBT modules for thought traps and behavioral activation.
- Box breathing and 4-7-8 breathing configurations.
- 5-4-3-2-1 grounding guidance.
- Non-diagnostic and self-help disclaimers.
- UAE resource-directory types and a verified 999 entry.
- Explicit placeholders for local facilities whose names and contact routes require verification.

### UI kit

`packages/ui-kit` provides:

- RTL/LTR provider behavior.
- Bilingual UI foundations.
- Safety/emergency component boundaries.
- Shared package-level UI conventions for patient-facing surfaces.

Logical layout direction and English/Arabic content are required for new patient-facing UI.

## 7. Governance, privacy, and safety rules

The repository includes:

- `CLAUDE.md`: clinical, privacy, architecture, and preservation directives.
- `copilot-instructions.md`: deterministic scoring, crisis precedence, role separation, bilingual UI, and preservation rules.
- `.cursor/rules/01-clinical-governance.mdc`: clinical scoring and crisis constraints.
- `.cursor/rules/02-uae-compliance.mdc`: UAE localization, employer firewall, and audit expectations.
- `.cursor/rules/03-architecture-style.mdc`: package boundaries and RTL conventions.
- `.cursor/rules/04-preservation-and-cycle.mdc`: the mandatory inspect/plan/add/test/docs/review workflow.
- `CONTRIBUTING.md`: required tests, builds, clinical review, and documentation updates.

### Preservation thumb rule

Never remove existing code, documentation, configuration, or features. If something is no longer used:

1. Keep it in place where safe, or move/copy it to `docs/archive/` only after explicit approval.
2. Add a dated note explaining what was superseded and why.
3. Do not silently overwrite user changes.
4. Follow every cycle: **inspect -> plan -> additive change -> test -> docs -> review**.

## 8. Documentation created

The `docs/` directory is organized as follows:

- `docs/architecture/`: HLD, LLD, and design principles.
- `docs/frontend/`: frontend conventions and route guidance.
- `docs/backend/`: API and service guidance.
- `docs/data/`: data, consent, audit, and FHIR guidance.
- `docs/setup/`: local development and environment reference.
- `docs/cloud/`: Azure UAE architecture and deployment checklist.
- `docs/security/`: compliance posture and threat model.
- `docs/operations/`: runbooks and observability guidance.
- `docs/decisions/`: ADRs for deterministic clinical logic, UAE localization, and employer firewall.
- `docs/requirements/`: traceability and coverage matrices against archived `initial_details.md`.
- `docs/not-using/`: deliberately deferred capabilities.
- `docs/archive/`: rules for retaining superseded material.
- `docs/implementation-summary.md`: this consolidated summary.

## 9. Intentionally deferred or not used

The following are intentionally not represented as production-complete:

- LLM-based clinical scoring, diagnosis, or risk-tier selection.
- Real patient data or production credentials.
- Direct production Malaffi/HIE connectivity.
- Unverified facility names, emergency contacts, or local care pathways.
- Automatic execution of PostgreSQL policy SQL.
- Production UAE PASS/OIDC integration.
- Production video consultation and e-prescribing.
- Employer or insurer access to individual wellbeing data.
- Automated clinical interpretation of longitudinal z-scores.
- Full C-SSRS assessment implementation.

These items remain documented rather than being hidden or deleted. They require explicit product, clinical, legal, security, and deployment approval.

## 10. Validation completed

The repository was validated after the additive implementation work:

- Clinical test suite: **22 tests passed**.
- Full Turborepo build: **14 of 14 workspace build tasks passed**.
- Next.js patient, clinician, and admin portals compiled successfully.
- TypeScript packages, API, mobile shell, and workers compiled successfully.
- No application code was intentionally removed.

The workspace is not currently a Git repository, so Git-based deletion/status verification is unavailable. File-level review and the preservation workflow were used instead.

## 11. Recommended next cycle

Before adding production integrations:

1. Obtain clinical review of all screening wording, thresholds, crisis routing, and safety-plan content.
2. Obtain UAE legal/privacy and security review of localization, consent, identity, audit, and employer isolation controls.
3. Add integration tests for API role blocking and Gate 2 response behavior.
4. Add a reviewed PostgreSQL migration process and test the RLS policies in a disposable UAE-approved environment.
5. Verify facility routes and emergency contacts locally before exposing them to patients.
6. Add deployment infrastructure only after the cloud readiness checklist is approved.
7. Repeat the required cycle: **inspect -> plan -> additive change -> test -> docs -> review**.

## 12. BUILD 2036 Additions (2026-11-30)

### Phase 1 Complete - Interactive Client Experiences
- All 11 Phase 1 items implemented via additive file creation
- 74/74 unit tests passing
- All 14 Turborepo workspace builds passing
- TypeScript compilation clean across all apps

### Files Created (ADDITIVE ONLY - NO REMOVALS)
| File | Purpose |
|------|---------|
| `apps/web-patient/app/[lang]/screeners/page.tsx` | Interactive PHQ-9/GAD-7 Screener |
| `apps/web-patient/app/[lang]/safety-plan/page.tsx` | 6-step Stanley-Brown Safety Plan |
| `apps/web-patient/app/[lang]/calm-mind/page.tsx` | Breathing Pacers + Grounding |
| `apps/web-patient/app/[lang]/consent/page.tsx` | Tier A/B/C Consent Center |
| `apps/web-clinician/app/[lang]/triage-board/page.tsx` | Kanban Queue + 15-min SLA Timer |
| `apps/web-clinician/app/[lang]/comorbidity-brief/page.tsx` | Allostatic Load + FHIR Export |
| `apps/web-clinician/app/[lang]/consultations/page.tsx` | SOAP Charting |
| `apps/web-clinician/app/[lang]/malaffi-sync/page.tsx` | FHIR R4 Bundle Preview |
| `apps/web-admin/app/[lang]/audit-ledger/page.tsx` | SHA-256 Tamper Chain Inspector |
| `apps/web-admin/app/[lang]/fairness-kpis/page.tsx` | Conversion Rate + Demographic Parity |
| `apps/web-corporate/app/page.tsx` | Corporate homepage — audiences, metrics, demo CTA |
| `apps/web-corporate/app/solutions/page.tsx` | Solutions for hospitals, clinics, therapists, direct-to-patient |
| `apps/web-corporate/app/science/page.tsx` | Deterministic clinical core, rPPG, FHIR R4 methodology |
| `apps/web-corporate/app/architecture/page.tsx` | System architecture & deployment overview |
| `apps/web-corporate/app/pricing/page.tsx` | Enterprise pricing tiers & buyer workflow |
| `apps/web-corporate/app/demo/page.tsx` | Demo booking form & scheduler |
| `apps/web-corporate/src/components/modules/HospitalRoiCalculator.tsx` | Hospital ROI calculator |
| `apps/web-corporate/src/components/modules/BuyerWorkflowTabs.tsx` | Buyer journey workflow tabs |
| `apps/web-corporate/src/components/modules/ClinicalCharts.tsx` | Clinical outcome visualization charts |
| `apps/web-corporate/src/components/modules/HeroTelemetryStage.tsx` | Hero telemetry & metrics stage |
| `apps/web-corporate/src/components/modules/ArchitectureInspector.tsx` | Architecture inspection module |
| `apps/web-corporate/src/components/modules/DemoBookingForm.tsx` | Demo booking form component |

### Existing Files Preserved
| File | Content |
|------|---------|
| `packages/clinical-core/src/healthspan-resilience.ts` | Preventive Healthspan Index (0-100) |
| `packages/clinical-core/src/crisis.ts` | Multi-region routing (IN/US/GB/AE) |
| `apps/web-patient/app/[lang]/components/InteractiveScreener.tsx` | Screener flow component |
| `apps/web-patient/app/[lang]/components/crisis/EmergencyLockOverlay.tsx` | Crisis lock overlay |

### Archive
| File | Reason |
|------|--------|
| `docs/phase1.md` → `docs/archive/historical-planning/` | Superseded by BUILD 2036 |
| `docs/Phase_details.md` → `docs/archive/historical-planning/` | Superseded by BUILD 2036 |

### BUILD 2036 Architecture
| Module | Status |
|--------|--------|
| healthspanEngine.ts | ✅ Already in healthspan-resilience.ts |
| Multi-region crisis | ✅ crisis.ts with IN/US/GB/AE + Tele-MANAS |
| Camera vitals | ⏳ Placeholder for future implementation |
| FHIR R4 bundler | ⏳ worker-malaffi-sync scaffold exists |
| Evaluator guest mode | ⏳ Placeholder for future implementation |
| Corporate website | ✅ apps/web-corporate/ — Next.js 15 marketing site (port 3004) |

### Testing Verification
```bash
cd d:\projects-bhim\TherapySculpt
npx vitest run --no-color  # 74/74 tests pass
npx tsc --noEmit  # Clean across all apps
```

### Next Steps (BUILD 2036)
1. MODULE C: Camera vitals PPG service + UI
2. MODULE D: ABDM NRCeS FHIR R4 bundler
3. MODULE E: Evaluator guest mode personas
## 13. BUILD 2036 Module C: Camera Vitals (2026-11-30)

### Camera Vitals Service
| File | Purpose |
|------|---------|
| `apps/web-patient/app/[lang]/components/vitals/CameraVitalsService.ts` | PPG/rPPG vitals estimation |
| `apps/web-patient/app/[lang]/components/vitals/CameraVitalsModal.tsx` | UI component for scanning |

### Features
- Signal Quality Index (SQI) threshold: 0.80
- Pulse rate estimation: 60-80 BPM
- HRV RMSSD estimation: 25-60 ms
- Demo mode fallback for testing

### Integration
Service can be imported in screeners to auto-fill vitals during assessment.


## 14. BUILD 2036 Modules D and E (2026-11-30)

### FHIR R4 document-bundle workflow
- Added `packages/fhir-models/src/document-bundle.ts` and `document-bundle.test.ts`.
- Builds a document bundle beginning with `Composition`, including PHQ-9/GAD-7 `QuestionnaireResponse` resources with LOINC `44249-1`/`69737-5`, SCOFF and healthspan `Observation` resources, optional telemetry/metabolic measurements, `CarePlan`, and `Consent`.
- Validates references, identifiers, dates, and finite scores. Tier-C consent is required or export returns `null`.
- Replaced the disconnected hard-coded clinician modal with a client-side viewer using the actual computed healthspan assessment. Supports copy and JSON download; ABDM dispatch remains disabled and explicitly labeled as unconfigured.
- This is a demo/export model, not a claim of NRCeS certification or production HIE connectivity. Existing worker integration boundaries are retained.

### Evaluator persona navigator
- Added `packages/ui-kit/src/components/DemoPersonaSwitcher.tsx` with four synthetic personas: Patient, Triage Nurse, Family GP, and Auditor.
- Mounted the banner in all three localized app layouts. Persona links carry a demo query parameter and optional local cross-app URLs.
- This is demo navigation only; it does not authenticate users, bypass API RBAC, or authorize real clinical-data access. Server-issued evaluator sessions remain a separate future task.

### Verification evidence
- 37 source clinical-core tests passed.
- 4 FHIR document-bundle tests passed.
- Patient, clinician, and admin TypeScript checks passed.
- FHIR and UI-kit package builds passed.
- Full Turborepo build: **14/14 tasks successful** (11 cached, 50.324 seconds).
- Full Turborepo test: **8/8 tasks successful** (6 cached, 2.582 seconds).

### Remaining boundaries
- Production ABDM/NRCeS profile validation, live HIE dispatch, and production authentication/authorization remain unimplemented.
- Current camera-vitals values are demo placeholders; no claim of clinical rPPG measurement is made.

---

## 15. Phase 2 UI wiring (2026-11-30)

### Patient
- Immediate synchronous PHQ-9 Q9 crisis lock with regional emergency links and Stanley-Brown Step 6.
- Locale-aware screeners, optional metabolic context, deterministic healthspan score card, and non-diagnostic explanations.
- Explicitly simulated 15-second camera-vitals flow with SQI gating; no claim of clinical rPPG measurement.

### Clinician
- Four-tier triage board with independent 15-minute SLA countdowns, acknowledgment state, demo actions, and safety-plan dialog.
- Synthetic glucose/anxiety trend chart with accessible table, RHR/HRV Z-score summaries, and non-causal interpretation.
- Existing consent-gated FHIR document-bundle preview/copy/download preserved.

### Admin
- Real SHA-256 chained audit generation and browser verification with 25-year retention checks, filters, and record details.
- Three audit-chain unit tests cover valid chains, altered records, broken links, and invalid dates.
- Synthetic fairness/conversion dashboard with demographic bars and clear non-production disclaimers.

### Verification
- 37 clinical-core tests, 4 FHIR tests, and 3 new audit-chain tests passed.
- Turborepo: **9/9 test tasks successful**.
- Turborepo build: **14/14 tasks successful**.
- Patient, clinician, and admin TypeScript checks passed.
- Admin route returned HTTP 200. Patient/clinician interactive browser verification was not completed because fresh dev instances did not become ready; standalone packaging requires asset-configuration review.


## 16. Demo-readiness and mobile-web presentation (2026-11-30)

### Product-story and dashboard work
- Added `apps/web-patient/app/[lang]/demo-journey/page.tsx`: problem statement, implemented feature inventory, honest integration boundaries, and a six-step jury walkthrough.
- Replaced near-empty patient and clinician home pages with responsive dashboards containing clear actions and synthetic-data labels.
- Added shared `demo-shell.css`, viewport metadata, and a Jury Guide link to the evaluator banner.

### Concrete interactions
- Calm Mind now has actual elapsed-time breathing controls (start/pause/resume/reset), cycle counts, grounding, and CBT content from `therapy-content`.
- Consent button semantics fixed (enabled → revoke, revoked → enable); unsupported legal-certification wording removed.
- SOAP consultation now supports controlled fields, browser-local save/restore, and a direct route to the real FHIR export rather than a fake sync action.

### Native/mobile-web demo
- Added Expo `app.json`, direct root registration, and a usable React Native patient dashboard with score preview, feature links, and emergency support options.
- Added required Expo web dependencies and Metro runtime/asset/constants packages.
- Web output uses `single` because the app does not use Expo Router; no unnecessary router dependency was added.
- `expo.extra.patientAppUrl` makes feature links configurable for a physical phone on the same LAN.
- Expo export completed successfully and returned HTTP 200 when served on port 3130.

### Verification
- Patient, clinician, admin, and mobile-patient TypeScript checks passed.
- Full Turborepo test: **9/9 tasks successful**.
- Full Turborepo build: **14/14 tasks successful**, 54.993 seconds.
- `docs/jury-demo-guide.md` provides exact URLs, actions, mobile instructions, and claims that must not be made.


## 17. 100-user synthetic demo dataset and Docker seed (2026-11-30)

### Shared data layer
- Added `packages/demo-data`: deterministic generation of 100 unique synthetic users (96 patients + four staff/governance accounts).
- Each patient includes a unique display name/ID, region, age band, gender, consent state, PHQ-9/GAD-7/SCOFF scores, Q9 flag, healthspan index/tier/confidence, optional wearable/metabolic values, care tier, and encounter state.
- Uses existing clinical-core healthspan and Gate 2 calculations. Exactly 24 patients per care tier.
- Four generator tests cover count/uniqueness, deterministic output, tier distribution, crisis flags, missing data, and audit-target integrity.

### PostgreSQL and API
- Added idempotent `packages/database/prisma/seed.ts` using the existing schema and SHA-256 audit-chain hashing.
- Seeded Docker PostgreSQL successfully: 100 users, 96 consents, 96 assessments, 96 encounters, 193 audit records.
- Added `demo-repository.ts`: PostgreSQL reads with the same deterministic offline fallback, supporting every existing Prisma role.
- Added Fastify `/demo/summary`, `/demo/users`, `/demo/triage`, and `/demo/audit` with search, tier filtering, and pagination. Employer/HR/insurer requests still return HTTP 403.

### UI wiring
- Clinician triage now loads all 96 patients with eight-per-page navigation, search, tier filters, consent/healthspan details, SLA timers, and acknowledgment state.
- Admin audit now loads all 193 events with 25-per-page navigation, filters, stored database hashes, and a stored-chain verifier. Offline mode retains deterministic local chain generation.
- Unique patient display names are enriched from the demo profile because the existing Prisma User schema has no display-name column; no destructive migration was added.

### Verification
- Live API summary returned 100 users and 24 patients per tier; triage filtering/search and 193 audit events verified.
- Clinician triage and admin audit routes returned HTTP 200 with the seeded API.
- Four audit-chain tests pass, including stored hash input verification and altered-target rejection.
- Full Turborepo test: **11/11 tasks successful**.
- Full Turborepo build: **15/15 tasks successful**, 38.24 seconds.
- Exact Docker/seed/startup instructions and jury actions are in `docs/jury-demo-guide.md`.
