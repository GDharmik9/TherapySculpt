## Current frontend infrastructure

The shared header keeps distinct Patient, Clinician, and Governance branding. Evaluator links use centralized environment-driven URLs rather than scattered ports. General UI labels are English-first; Arabic clinical screener/crisis support remains intact.

Root layouts suppress only body-level extension hydration mismatches such as Grammarly attributes. Patient `/mobile/` serves Expo through a Next.js route and rewrites its asset prefix to `/mobile/_expo/`.

Run all three portal TypeScript checks and production builds after shared UI changes. Rebuild `packages/ui-kit` before portal checks when its declarations change.

### BUILD 2036 patient platform routes

`apps/web-patient` now uses a shared localized navigation shell and the v2.0 design tokens across the patient home, check-in (`/screeners`), healthspan dashboard (`/dashboard`), Calm Mind (`/calm-mind`), care catalog (`/care-plans`), profile/safety plan (`/profile` and `/safety-plan`), privacy (`/privacy` and `/consent`), and Gate 2 demo (`/safety-lock`).

Patient-entered check-ins, profile notes, consent preferences, and the demonstration audit chain remain browser-local. The camera PPG flow is simulated; the FHIR preview uses synthetic identifiers and requires Tier-C consent; the app does not claim live device connections, HIE transport, nurse dispatch, bookings, payments, or WORM retention.

### Shared application infrastructure (2026-11-30)

- Patient (**3000**), Clinician (**3101**), Governance (**3103**), API (**4000**); Docker uses **3000/3001/3002**.
- `packages/ui-kit/src/demo-urls.ts` centralizes public URLs; Patient hosts `/en/corporate` and Expo web at `/mobile/`.
- Prisma/PostgreSQL provides persistence; `packages/demo-data` provides deterministic offline fallback.
- Clinical scoring/crisis decisions remain deterministic; demo links are not authentication.

---

## Previous version

_Preserved original content from before the 2026-11-30 infrastructure documentation update._

# Frontend

`web-patient` provides patient screening, consent, safety-plan, calm-mind, and appointment routes. `web-clinician` provides triage, consultation, comorbidity, and Malaffi-sync placeholders. `web-admin` provides audit/fairness views. `mobile-patient` is an Expo shell.

Preserve logical RTL-friendly layouts and bilingual patient content. Crisis UI must remain accessible and expose 999 and Safety Plan Step 6. This scaffold is not production-ready.