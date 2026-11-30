Here are the detailed, modular prompts for **Phase 2: UI Wiring**, broken down step-by-step. You can copy and paste each prompt individually into **Cursor Composer (`Cmd+I` / `Ctrl+I`)**, **Windsurf**, or **Claude Code**.

---

### PROMPT 2.1: Patient PWA Wiring (`apps/web-patient`)
```markdown
You are an expert Next.js 15 (App Router), React, and Tailwind CSS engineer.
In `apps/web-patient`, complete the interactive patient experience by wiring the deterministic clinical scoring, the Zero-Hardware Camera Vitals scanner, and the sub-150ms emergency crisis lock.

### 1. Zero-Hardware Camera Vitals (`components/vitals/CameraVitalsModal.tsx`)
Create a modal simulating/executing real-time optical PPG (photoplethysmography):
- Viewfinder circular layout with target overlay guiding the user to center their face or cover the rear camera lens.
- Animated pulsating waveform showing live feedback:
  - Resting Heart Rate (BPM) (e.g., 72 BPM)
  - Autonomic HRV RMSSD in ms (e.g., 42 ms)
  - Signal Quality Index (SQI) gated at >= 0.80.
- State machine: Idle -> Scanning (15s countdown) -> Complete (passes extracted metrics to the parent state).

### 2. Interactive Screener & Healthspan Index (`app/[lang]/screeners/page.tsx`)
Build an adaptive questionnaire stepper for PHQ-9, GAD-7, and optional metabolic context:
- Uses deterministic scoring from `@therapy-sculpt/clinical-core`:
  - Computes raw totals and the 0–100 Preventive Healthspan Score ($S_{PHR}$).
  - Dynamically calculates the Signal Confidence Index (γ) based on answered questions and connected vitals.
- Renders `components/healthspan/HealthspanScoreCard.tsx`:
  - Prominent 0–100 score dial/badge with assigned risk tier (Tier 1: Optimal to Tier 4: Acute Triage).
  - Dual non-diagnostic explainer cards: "What This Score Means" vs. "What This Does NOT Mean (Not a medical diagnosis)".
- Button to trigger `<CameraVitalsModal />` to scan live vitals and update the $S_{PHR}$ score.

### 3. Sub-150ms Gate 2 Emergency Lockout (`components/crisis/EmergencyLockOverlay.tsx`)
Wire an immediate screen lockout hook:
- Triggers instantly if PHQ-9 Question 9 > 0 or if acute self-harm triggers are detected in any input.
- Bypasses all standard UI navigation and freezes LLM generation.
- Surfaces direct one-touch regional calling:
  - India: Tele-MANAS (`tel:14416`) and National Emergency (`tel:112`)
  - US: 988 Lifeline (`tel:988`)
- Renders Step 6 (Means Safety) of the Stanley-Brown plan: "Please step away from immediate physical dangers. Stay in an open room with a family member or friend while help connects."
- Status banner: "Triage nurse alerted (15-min response SLA active)."

Ensure all styles use clean Tailwind CSS, Lucide icons, and work with mock fallback data if the API backend is offline.
```

---

### PROMPT 2.2: Clinician Portal Wiring (`apps/web-clinician`)
```markdown
You are an expert Next.js 15 and healthcare frontend engineer.
In `apps/web-clinician`, implement the clinical workstation interfaces covering the 4-tier stepped triage board, the comorbidity brief, and the ABDM FHIR R4 bundle inspector.

### 1. Stepped Care Triage Board (`app/[lang]/triage-board/page.tsx`)
Create a 4-column clinical triage board:
- Columns:
  1. Tier 1: Optimal Resilience / Self-Care
  2. Tier 2: Mild Physiological Drift / Guided CBT
  3. Tier 3: Moderate Neuro-Metabolic Risk / GP Brief Required
  4. Tier 4: Acute Crisis & Suicide Risk
- Urgent 15-Minute SLA Timer on Tier 4 cards:
  - Flashing badge with a real-time countdown timer (e.g., `12:44 remaining`) showing elapsed time since Gate 2 trigger.
  - Quick action buttons: "Acknowledge Alert", "Launch Immediate Call", "View Stanley-Brown Plan".
- Mock patient queue pre-seeded with realistic cases.

### 2. Physical-Mental Comorbidity Brief (`app/[lang]/comorbidity-brief/page.tsx`)
Build an analytical decision-support screen for Primary Care GPs:
- Visual dual-axis trend graph comparing:
  - 90-day Fasting Blood Glucose / HbA1c trajectory (mg/dL / %)
  - GAD-7 anxiety score spikes over the same 90-day timeline.
- Clinical correlation callout banner:
  - "Neuro-metabolic correlation detected: Acute anxiety elevations precede glycemic decompensation by 48–72 hours via sustained HPA-axis cortisol drive."
- Summary cards showing baseline Resting Heart Rate (RHR) Z-score drift (+1.8σ) and HRV drop (-2.1σ).

### 3. NRCeS HL7 FHIR R4 Bundle Exporter & Viewer (`components/fhir/FhirBundleModal.tsx`)
Create an interactive JSON document viewer showing the export ready for India's Ayushman Bharat Digital Mission (ABDM) and national HIEs:
- Formats a compliant `Bundle` of type `document` with:
  - `Composition` (patient ABHA address, doctor HPR ID, clinic HFR ID)
  - `QuestionnaireResponse` (LOINC 44249-1 for PHQ-9, LOINC 69737-5 for GAD-7)
  - `Observation` ($S_{PHR}$ composite score, autonomic HRV Z-scores)
  - `CarePlan` (stepped digital therapeutics and review schedule)
- Features syntax highlighting, copy-to-clipboard, and a "Sign & Dispatch to ABDM" mock action button.
```

---

### PROMPT 2.3: Admin & Governance Portal Wiring (`apps/web-admin`)
```markdown
You are an expert full-stack Next.js 15 engineer specializing in compliance, privacy, and data governance.
In `apps/web-admin`, complete the governance dashboards enforcing India's DPDP Act 2023, HIPAA privacy-by-design, and clinical fairness monitoring.

### 1. 25-Year Cryptographic Audit Ledger (`app/[lang]/audit-ledger/page.tsx`)
Create an audit log table that displays the tamper-evident SHA-256 chained ledger:
- Columns:
  - Timestamp (ISO format)
  - Actor Role & ID (e.g., `PATIENT:ABHA-8921`, `NURSE:HPR-1042`, `SYSTEM:GATE2_GUARD`, `EMPLOYER:BLOCKED`)
  - Target Patient Pseudonymized Hash
  - Event Action (`CONSENT_GRANTED_TIER_C`, `CRISIS_LOCK_TRIGGERED`, `UNAUTHORIZED_HR_READ_BLOCKED`)
  - Status Badge (`VERIFIED_VALID` in green or `TAMPER_DETECTED` in red)
  - Chained SHA-256 Digest preview (e.g., `e3b0c44298fc...`) with a 1-click modal to inspect the mathematical hash link to the previous record.
- Filter toolbar to view: "Crisis Interventions", "Blocked Employer Queries", and "Consent Revocations".

### 2. Health Equity & Conversion Dashboard (`app/[lang]/fairness-kpis/page.tsx`)
Build an executive monitoring dashboard showing clinical efficacy and fairness metrics:
- KPI Cards:
  - Screening-to-Care Conversion Rate (e.g., 48.6% vs. 14% traditional baseline)
  - Median Crisis Response Time (e.g., 8.4 minutes vs. 15-minute statutory SLA)
  - Total Unauthorized Corporate Inquiries Blocked (e.g., 100% firewall rejection rate)
- Demographic Parity Chart:
  - Conversion rates broken down by age bands (18–24, 25–40, 41–60, 60+) and gender to demonstrate algorithmic non-bias under DECIDE-AI standards.
```

---

### PROMPT 2.4: 1-Click Evaluator Demo Switcher (`packages/ui-kit` / Shared Root)
```markdown
You are an expert frontend UI engineer.
Create a top-level demo switcher component `<DemoPersonaSwitcher />` and mount it across all three applications (`apps/web-patient`, `apps/web-clinician`, `apps/web-admin`) so the TiE Global Summit hackathon judges can navigate the entire system with zero friction.

### Component Requirements:
Create `packages/ui-kit/src/components/DemoPersonaSwitcher.tsx`:
- Render as a slim, dark (`bg-slate-900 text-white`) top banner fixed across the viewport header.
- Branding pill: Pulsing red indicator with text: "BUILD 2036 | Evaluator Sandbox".
- Quick-switch buttons with distinct icons:
  1. `[Patient App]`: Links to `/screeners` pre-loaded as `patient.demo@therapysculpt.in` ($S_{PHR} = 54.2$, Tier 3 moderate risk, test camera vitals scan).
  2. `[Nurse Station]`: Links to `/triage-board` pre-loaded as `nurse.triage@telemanas.gov.in` (showing active Tier 4 crisis alert with 15-minute SLA timer).
  3. `[Family GP EMR]`: Links to `/comorbidity-brief` pre-loaded as `doctor.gp@ayushman.gov.in` (showing diabetes-anxiety drift graph and FHIR R4 JSON viewer).
  4. `[Audit Ledger]`: Links to `/audit-ledger` pre-loaded as `admin.audit@dpdp.gov.in` (showing 25-year SHA-256 chained audit logs).

Ensure smooth client-side routing, responsive mobile folding, and zero layout shift on the main content areas.
```