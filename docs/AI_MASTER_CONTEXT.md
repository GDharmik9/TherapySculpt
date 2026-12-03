# TherapySculpt — AI Master Context

**Canonical repo guide · BUILD 2036 · updated 2026-12-03.** Read this file plus only the target workspace/package documentation before working. This is a challenge/demo scaffold, not clinical validation, legal certification, or production-readiness approval.

## Monorepo and domain topology

pnpm 9 / Turborepo 2 workspace; Node ≥20; TypeScript 5.9.x in the current install; strict shared baseline at `packages/config/typescript/base.json`. `pnpm-workspace.yaml` includes `apps/*`, `packages/*`, `services/*`. Hosts below are intended/public mappings from docs and deployment configuration, not assertions that DNS or production ingress is currently live. `—` means no separate domain or HTTP dev port.

| Workspace | Domain / local port | Framework | Responsibility |
|---|---|---|---|
| `apps/web-corporate` | `therapysculpt.tech` / 3004 | Next.js 15, React 19 | Corporate marketing, solutions, science, architecture, pricing/ROI, demo launcher. |
| `apps/web-patient` | `patient.therapysculpt.tech` / 3000 | Next.js 15 | Localized patient portal, check-ins, safety plan, consent, simulated camera-vitals demo; hosts `/mobile/` companion preview. |
| `apps/web-clinician` | `clinician.therapysculpt.tech` / 3101 | Next.js 15 | Triage, 15-minute SLA UI, comorbidity brief, consultation, FHIR preview. |
| `apps/web-admin` | `admin.therapysculpt.tech` / 3103 | Next.js 15 | Governance/audit ledger and synthetic fairness KPIs. |
| `apps/api-server` | `api.therapysculpt.tech` / 4000 (`PORT`) | Fastify 5, TypeScript | Screening/demo APIs, role checks, deterministic offline demo fallback. |
| `apps/mobile-patient` | No separate host; companion links to patient portal / Expo default Metro 8081 (not pinned) | Expo, React Native | Packaged mobile companion/web export; not the full patient application. |
| `packages/clinical-core` | — | Pure TypeScript | Screening, Healthspan Index, crisis and safety-plan calculations. |
| `packages/config` | — | Shared TypeScript config | Compiler baseline and shared project configuration. |
| `packages/contracts` | — | TypeScript + Zod | Shared API/clinical DTO validation and role contracts. |
| `packages/database` | — | Prisma, PostgreSQL | Schema, demo repository, audit/RLS policy artifacts; policy SQL needs reviewed deployment. |
| `packages/demo-data` | — | TypeScript | Deterministic synthetic demo dataset; never real patient data. |
| `packages/fhir-models` | — | TypeScript | Minimal FHIR R4 models and consent-gated document-bundle preview/export. |
| `packages/therapy-content` | — | TypeScript | Bilingual self-help/CBT and safety content. |
| `packages/ui-kit` | — | React + TypeScript | Shared UI/layout direction, portal URL helpers, demo navigation/primitives. |
| `services/worker-scoring` | — / no HTTP port | TypeScript worker (`tsx`) | Background scoring/longitudinal task boundary. |
| `services/worker-crisis-dispatch` | — / no HTTP port | TypeScript worker (`tsx`) | Urgent dispatch queue boundary; a live nurse integration is not verified. |
| `services/worker-malaffi-sync` | — / no HTTP port | TypeScript worker (`tsx`) | Legacy-named FHIR/HIE sync boundary; no live Malaffi/ABDM dispatch is configured. |

Cross-domain links must be environment-driven, never hard-code production localhost. Corporate uses `NEXT_PUBLIC_PATIENT_URL`, `NEXT_PUBLIC_CLINICIAN_URL`, `NEXT_PUBLIC_ADMIN_URL`; portal/API settings are documented in `docs/setup/environment-reference.md`. Public `NEXT_PUBLIC_*` values are build-time values.

## Non-negotiable clinical, privacy and security guardrails

- **Deterministic only:** PHQ-9, GAD-7, SCOFF, and the 0–100 Preventive Healthspan Index use pure deterministic TypeScript. Never use an LLM/probabilistic model to score, diagnose, infer missing answers, or choose risk tiers. Screeners are not diagnoses; retain patient-facing disclaimers.
- **Gate 2:** PHQ-9 Q9 > 0 or a supported bilingual acute-crisis match takes precedence: `TIER_4`, `criticalFlag: true`, lock general navigation/AI, show emergency routes and Stanley-Brown Safety Plan Step 6, and request urgent human follow-up. Target sub-150ms is a design/SLA target, not a measured clinical guarantee. Regional routing is configurable (India 112 / Tele-MANAS 14416; other configured regions as verified). The 15-minute nurse SLA/queue is a demo responsibility unless live operations are separately verified.
- **Privacy fortress:** Separate patient/clinician/admin roles; EMPLOYER/HR/INSURER must never access individual clinical data (deny with HTTP 403). Consent tiers A/B/C are independent and revocable. Use PostgreSQL 16 RLS and append-only SHA-256 chained audit metadata with 25-year retention policy. The scaffold’s policy artifacts/metadata are not proof that production RLS, legal retention, or certification is deployed.
- **Standards and residency:** DPDP Act 2023, ABDM, and HL7 FHIR R4 are design/integration targets; do not claim certification or live exchange. Apply residency by deployment/data contract: current Azure scaffold defaults to `uaenorth`, not a universal UAE-only rule. Obtain region-specific clinical, legal, privacy, security, and deployment approval.

## Engineering and Stitch porting rules

- Keep strict TypeScript, App Router conventions, `@therapy-sculpt/*` package boundaries, and RTL/logical CSS for bilingual patient surfaces. Never import one app directly from another.
- Port Stitch references as typed React components (server by default; client only for interaction). **Never paste raw HTML, scripts, or CDN stylesheet links.** The export under `docs/.stitch-ref-corporate/` is read-only visual guidance.
- UI standard: shadcn/ui-compatible local primitives plus Tailwind design tokens; preserve the clinical palette and isolate safety crimson to Gate 2 indicators. Interactive client state follows the Zustand Slices pattern; remote server state uses TanStack Query. These libraries are not currently declared in app manifests: do not add fictional imports—add dependencies deliberately when implementing that architecture.
- Preserve working workflows and user edits. Inspect → plan → additive change → scoped test/build → documentation → review. Do not claim a demo preview is authorization or a real clinical integration.

## Current status and roadmap (2026–2036)

**Built in the repository:** six app workspaces, shared clinical/contract/database/FHIR/UI/data/content packages, three worker entrypoints, Docker/Azure deployment scripts, and corporate routes `/`, `/solutions`, `/science`, `/architecture`, `/pricing`, `/demo` with local charts, ROI controls, tabs, inspector, and booking-form validation. Patient/clinician/admin screens provide synthetic demo workflows. Camera rPPG values are simulated; FHIR bundle is a local preview/export; live nurse dispatch, evaluator authentication, production RLS, and live ABDM/Malaffi HIE exchange are not verified. Corporate demo form is client-side only unless separately wired.

**Verification evidence:** implementation docs record 11/11 Turborepo test tasks and 15/15 build tasks at the 2026-11-30 baseline. Corporate `pnpm --filter web-corporate typecheck` and `build` passed in the last focused validation before later config edits. Re-run checks on current files before relying on either result. Never present recorded historical checks as current verification.

**Next milestones:** (1) BUILD 2036 demo-day polish and scoped accessibility/browser checks; (2) validate FHIR R4 bundles and consent mapping end-to-end in a non-production environment, then separately plan ABDM integration; (3) replace simulated camera vitals only after device/clinical validation; (4) implement/test tenant onboarding and actual RLS policies; (5) establish evidence, approvals, and operations before any production claims. Longer horizon 2027–2030: validated interoperability, regional/privacy review, monitored multi-tenant pilots. 2031–2036: evidence-led health, longevity, and biotechnology expansion; no roadmap item is a current capability by implication.

## Token-efficient agent workflow

1. Start here, then read only the named target workspace’s `package.json`, relevant source, and its own README/docs. Do not scan the whole monorepo by default.
2. Use scoped commands: `pnpm --filter <workspace> typecheck`, `build`, or `test`; use the relevant package filter for shared logic. Avoid root-wide commands unless the change crosses workspaces or the user requests them.
3. Exclude `.stitch-ref*`, `docs/archive/`, `node_modules/`, `pnpm-lock.yaml`, `.next/`, `.turbo/`, `dist/`, and `coverage/` from broad searches/context. Never read or modify generated assets unless necessary.
4. Check current file contents and diagnostics before editing. Report what was actually checked, including limits; request clinical/legal/security review for decisions outside code.
