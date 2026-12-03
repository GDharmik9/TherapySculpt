# Archived AI rules — 2026-12-03

_Preserved before replacing active rule files with pointers to `docs/AI_MASTER_CONTEXT.md`. Historical text only; do not treat as current requirements. Superseded regional and tool-specific rules are preserved for provenance, not loaded by agents._

## Previous version: `CLAUDE.md`

- Preserve the corporate site, distinct portal headers, environment-driven navigation, packaged Expo companion, and Docker/Azure scripts. Do not reintroduce hard-coded production localhost URLs.
- Clinical translation support remains intact even though general interface labels are English-first. Body-level hydration suppression is limited to browser-extension attributes; do not hide broader rendering errors.
- Keep `packages/clinical-core` pure and deterministic. Never use an LLM to calculate scores or risk tiers.
- PHQ-9, GAD-7, and SCOFF are screening instruments, not diagnoses. Preserve patient-facing non-diagnostic explanations.
- PHQ-9 Q9 > 0 or a bilingual acute-crisis match must immediately produce `TIER_4`, `criticalFlag: true`, a navigation/AI lockout, emergency routes, and Safety Plan Step 6.
- Patient health data and compute are intended for approved UAE regions (`uaenorth` in this scaffold). Do not add secrets or export data outside approved boundaries.
- Tier A/B/C consent is independent and revocable. Employers, HR, and insurers must never receive individual wellbeing or clinical data.
- Clinical reads, writes, and exports require append-only audit logging with chained tamper hashes and 25-year retention policy metadata.
- Use `@therapy-sculpt/*` package boundaries, strict TypeScript, App Router pages, and logical RTL-friendly layout styles.
- This is a challenge/demo scaffold. Obtain clinical, legal, security, and UAE deployment approval before production use.
- Preservation thumb rule: never remove existing code, docs, configuration, or features; keep unused items aside. Move/copy superseded material to `docs/archive/` with a dated note only after explicit approval. Cycle: inspect → plan → additive change → test → docs → review.

## Previous version: `copilot-instructions.md`

Use `packages/ui-kit/src/demo-urls.ts` for cross-app links, preserve the user's header design, and distinguish development from Docker ports. Patient `/mobile/` is the Expo web companion, not the full native application. Clinical scoring/crisis decisions remain deterministic. Demo navigation is not authorization for real patient records. Preserve previous documentation content under `## Previous version`.

- Treat `packages/clinical-core` as a safety-critical deterministic library. Do not introduce probabilistic scoring, LLM calls, diagnosis, or silent missing-answer interpolation. Crisis matches and PHQ-9 Q9 positivity always take precedence.
- Keep patient, clinician, and administration roles separated; block `EMPLOYER` and `INSURER` from individual health data. All user-facing patient content must have English and Arabic variants and support RTL. This repository is a demo scaffold requiring professional review.
- Preservation thumb rule: never remove existing code, docs, configuration, or features; archive superseded material only after explicit approval. Cycle: inspect → plan → additive change → test → docs → review.

## Previous version: `.agents/rules.md`

1. Treat `.stitch-ref/` as a read-only visual spec; never copy raw HTML, inline scripts, or static CDN links into `apps/web-patient`.
2. Translate into strict TypeScript functional components (`Props`, zero `any`), with patient UI in `apps/web-patient/src/components/ui/` and features in `src/features/`.
3. Wire forms, check-in wizards, camera PPG simulations, and Gate 2 locks to existing Zustand slices, TanStack Query hooks, and deterministic packages.
4. Map Stitch colors into Tailwind/CSS tokens rather than hardcoding JSX hex values.
5. After porting any screen, run `pnpm --filter web-patient typecheck` and `build`.

## Previous version: `.cursor/rules/01-clinical-governance.mdc`

PHQ-9 (0–27), GAD-7 (0–21), and SCOFF are deterministic/non-diagnostic. PHQ-9 Q9 > 0 or English/Arabic crisis match sets `TIER_4` and `criticalFlag`; lock navigation and generative AI, show emergency routes and Step 6, and dispatch urgent human triage.

## Previous version: `.cursor/rules/02-uae-compliance.mdc`

Use approved UAE deployment regions; this scaffold uses `uaenorth`. Keep Tier A/B/C independently revocable. Reject `EMPLOYER`, `HR`, and `INSURER` access to individual clinical data. Audit clinical access append-only with chained tamper hashes and 25-year retention metadata.

## Previous version: `.cursor/rules/03-architecture-style.mdc`

Internal packages use `@therapy-sculpt/*`; never import one app from another. Patient-facing strings need English and Arabic variants. Prefer CSS logical properties and RTL-aware components over left/right-specific layout assumptions.

## Previous version: `.cursor/rules/04-preservation-and-cycle.mdc`

Never remove existing code, docs, configuration, or features. Keep unused items aside. Move/copy superseded content to `docs/archive/` with a dated note only after explicit user approval; do not silently delete or overwrite it. Every cycle: inspect → plan → additive change → test → docs → review.
