## Current jury infrastructure and entry points

| Surface | Local development URL |
|---|---|
| Corporate website | http://localhost:3000/en/corporate |
| Patient | http://localhost:3000/en |
| Clinician | http://localhost:3101/en/triage-board |
| Governance | http://localhost:3103/en/audit-ledger |
| Mobile companion | http://localhost:3000/mobile/ |
| API summary | http://localhost:4000/demo/summary |

The three `dev` scripts pin these ports. Start each portal and the API separately. Set `DATABASE_URL` before starting the API for PostgreSQL-backed data; otherwise it intentionally reports `OFFLINE_DEMO`.

Docker preview uses **3000/3001/3002**. Patient serves `/mobile/` directly, so a separate Python mobile preview is no longer required. See `setup/demo-deployment.md` for current Docker/Azure instructions.

Latest verified baseline: **11/11 tests, 15/15 builds, four production images, and 100 synthetic users**.
### Shared application infrastructure (2026-11-30)

- Patient (**3000**), Clinician (**3101**), Governance (**3103**), API (**4000**); Docker uses **3000/3001/3002**.
- `packages/ui-kit/src/demo-urls.ts` centralizes public URLs; Patient hosts `/en/corporate` and Expo web at `/mobile/`.
- Prisma/PostgreSQL provides persistence; `packages/demo-data` provides deterministic offline fallback.
- Clinical scoring/crisis decisions remain deterministic; demo links are not authentication.

---

## Previous version

_Preserved original content from before the 2026-11-30 infrastructure documentation update._

# TherapySculpt — Jury Demo Guide (BUILD 2036)

## 100-user local demo dataset

The demo now includes **100 unique synthetic users**: 96 patients plus a nurse, family GP, auditor, and blocked employer account. Each patient has a unique display name and synthetic identifier, region, age band, gender, consent state, PHQ-9/GAD-7/SCOFF scores, healthspan result, optional wearable/metabolic values, care tier, and encounter state.

The generator is in `packages/demo-data`. It uses the existing deterministic `calculateHealthspanResilienceIndex()` and `evaluateGate2()` functions. All 96 patients are distributed evenly across four care tiers (24 each). No real patient identities or records are used.

### Start PostgreSQL and seed the demo

```bash
# From the repository root, with Docker Desktop running
docker compose up -d postgres

# Build the shared generator once after changing it
pnpm --dir packages/demo-data run build

# Apply the existing Prisma schema and insert/upsert demo records
$env:DATABASE_URL = "postgresql://tsadmin:ts_secure_pass_2026@localhost:5432/therapysculpt?sslmode=disable"
pnpm --dir packages/database run db:push
pnpm --dir packages/database run db:seed
```

Expected seed counts:

- 100 users
- 96 consent records
- 96 assessments
- 96 clinical encounters
- 193 audit events

The seed is idempotent and can be rerun safely. It does not delete existing tables or run destructive migrations.

### Start the API and web apps

```bash
$env:DATABASE_URL = "postgresql://tsadmin:ts_secure_pass_2026@localhost:5432/therapysculpt?sslmode=disable"
pnpm --dir apps/api-server exec tsx src/main.ts
```

In separate terminals:

```bash
pnpm --dir apps/web-patient dev
pnpm --dir apps/web-clinician dev
pnpm --dir apps/web-admin dev
```

The clinician and admin apps use `NEXT_PUBLIC_API_URL` (default `http://localhost:4000`) to load the shared demo repository. If the API is unavailable, they use the same deterministic offline generator, so the jury demo remains usable.

### Demo API verification

- `GET http://localhost:4000/demo/summary`
- `GET http://localhost:4000/demo/users?role=PATIENT&limit=24`
- `GET http://localhost:4000/demo/triage?tier=TIER_4&limit=8`
- `GET http://localhost:4000/demo/users?role=PATIENT&search=Aarav&limit=4`
- `GET http://localhost:4000/demo/audit?limit=25`
- Employer/HR/insurer role requests remain blocked with `403` by the existing API pre-handler.

The admin audit response includes stored payload/tamper hashes, predecessor links, and retention dates. The ledger verifies those stored hashes in PostgreSQL mode and uses its deterministic local hash chain in offline mode.

### Jury data to show

- Clinician triage: all 96 patients, eight per page, search by name/ID/city, tier filters, SLA countdowns, and consent/healthspan details.
- Admin audit: 193 events, 25 per page, crisis/consent/firewall filters, hash inspection, and actual chain verification.
- The demo API summary reports 100 users and 24 patients in each care tier.

## The 30-second story

TherapySculpt shows a path from a personal wellbeing check to preventive healthspan guidance, immediate crisis support, clinician decision support, and verifiable privacy governance.

The important distinction is that this is a **deterministic clinical-support demonstration**, not an AI diagnosing a patient. Screening scores and risk signals are computed in pure TypeScript; clinicians and emergency services remain responsible for care.

## Start here

Open **http://localhost:3000/en/corporate** for the corporate/product website and direct demo links. Open **http://localhost:3000/en/demo-journey** for the six-step jury script. Every portal has a distinct header: **Patient App** (blue), **Clinician Workstation** (teal), and **Governance Admin** (purple). The **Corporate Website** button returns to the product website from any portal.

## Six actions to show

1. **Patient screening** — http://localhost:3000/en/screeners
   - Choose PHQ-9 or GAD-7 and answer the questions.
   - Review the non-diagnostic result and Preventive Healthspan Index.
   - Optionally add metabolic context or load the explicitly synthetic seven-day dataset.
2. **Crisis precedence** — in PHQ-9, answer Question 9 above zero.
   - The deterministic emergency lock appears immediately.
   - Show India 112 / Tele-MANAS 14416 or US 911 / 988 and Stanley-Brown Step 6.
   - No network or LLM call is needed for this path.
3. **Calm Mind and privacy** — http://localhost:3000/en/calm-mind and `/en/consent`
   - Start/pause/resume/reset the breathing pacer and review CBT/grounding content.
   - Revoke and re-enable consent tiers. Demo consent is stored only in this browser.
4. **Nurse triage** — http://localhost:3101/en/triage-board
   - Show the four tiers and independent 15-minute countdowns.
   - Acknowledge an alert and open the safety-plan dialog.
5. **Family GP** — http://localhost:3101/en/comorbidity-brief
   - Show the healthspan breakdown, synthetic anxiety/glucose trend, and RHR/HRV summaries.
   - Preview, copy, or download the actual consent-gated FHIR R4 document bundle.
   - Optionally open `/en/consultations` and save a local SOAP draft.
6. **Governance** — http://localhost:3103/en/audit-ledger
   - Filter synthetic crisis, consent, and blocked-employer events.
   - Inspect a hash link and click **Verify Chain Integrity** to perform actual SHA-256 verification in the browser.

## Mobile demonstration

The responsive patient web app works in a mobile browser viewport. The separate Expo app has a valid root registration, `app.json`, a mobile dashboard, and a static web export whose rendered content is checked by `pnpm test:mobile-web` (not just HTTP status). React and React DOM are pinned to 18.3.1 for Expo 52 / React Native 0.76 compatibility.

From the repository root:

```bash
pnpm --dir apps/mobile-patient run export:web -- --output-dir dist-web
python3 -m http.server 3130 --directory apps/mobile-patient/dist-web
```

Open **http://localhost:3130**. This is a companion demo shell with score preview, feature links, and emergency options—not the full native clinical application. The Next.js patient app remains the complete interactive patient demo.

For a physical phone on the same network, set `apps/mobile-patient/app.json` → `expo.extra.patientAppUrl` to `http://<your-LAN-IP>:3000`, then run the patient web app with `pnpm --dir apps/web-patient exec next dev -H 0.0.0.0`. Restart the Expo app after changing that URL. This is necessary because a phone cannot use the computer's `localhost` address.

## What to say is implemented

- Deterministic PHQ-9/GAD-7/SCOFF scoring and regional Gate 2 emergency routing.
- Healthspan index with signal-confidence and explicit missing-signal behavior.
- Functional breathing controls, consent toggles, triage countdowns, comorbidity trends, SOAP local drafts, and FHIR R4 preview/copy/download.
- Actual SHA-256 audit-chain generation/verification with 25-year retention metadata.
- Responsive patient dashboard, clinician dashboard, jury guide, and exported Expo mobile companion.

## What not to claim

- No real patient records, production evaluator authentication, live nurse dispatch, or video consultation.
- No real ABDM/NRCeS/HIE dispatch or certification.
- Camera-vitals values are simulated, not clinical rPPG measurements.
- Wearable histories, patient cases, fairness metrics, and governance records are synthetic.
- The Expo peer versions are isolated from the React 19 Next.js portals; verify iOS/Android device builds separately before calling the native app production-ready.

## Verified during demo-readiness work

- All three portal TypeScript checks passed.
- Mobile-patient TypeScript passed; React/React DOM are aligned to 18.3.1 for the Expo 52 / React Native 0.76 runtime.
- Expo web export completed, and `pnpm test:mobile-web` verifies rendered patient content and urgent-support disclosure on port 3130.
- Next.js portals explicitly resolve React 19 type definitions locally so Expo's React 18 types cannot leak into production layout validation.
- Turborepo: **11/11 test tasks successful**.
- Turborepo build: **15/15 tasks successful** after the corporate/header and mobile fixes.
