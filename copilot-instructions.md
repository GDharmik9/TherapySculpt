## Current application context

Use `packages/ui-kit/src/demo-urls.ts` for cross-app links, preserve the user's header design, and distinguish development from Docker ports. Patient `/mobile/` is the Expo web companion, not the full native application.

Clinical scoring/crisis decisions remain deterministic. Demo navigation is not authorization for real patient records. Preserve previous documentation content under `## Previous version

_Preserved original content from before the 2026-11-30 infrastructure documentation update._

# TherapySculpt Copilot instructions

Treat `packages/clinical-core` as a safety-critical deterministic library. Do not introduce probabilistic scoring, LLM calls, diagnosis, or silent missing-answer interpolation. Crisis matches and PHQ-9 Q9 positivity always take precedence over normal navigation. Keep patient, clinician, and administration roles separated; block `EMPLOYER` and `INSURER` from individual health data. All user-facing patient content must have English and Arabic variants and support RTL. This repository is a demo scaffold requiring professional review.

Preservation thumb rule: never remove existing code, docs, configuration, or features; keep unused items aside. Move or copy superseded material to `docs/archive/` with a dated note only after explicit approval. Each cycle follows inspect -> plan -> additive change -> test -> docs -> review.