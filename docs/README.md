## Documentation infrastructure

Active documentation covers the corporate website, three portals, synthetic-data API, packaged mobile companion, Docker preview, and Azure preparation. Historical prompts and superseded plans are under `docs/archive/historical-planning/`.

Primary paths are `jury-demo-guide.md`, `implementation-summary.md`, `setup/local-development.md`, and `setup/demo-deployment.md`. Updated project Markdown files retain earlier content below `## Previous version

_Preserved original content from before the 2026-11-30 infrastructure documentation update._

# TherapySculpt documentation

TherapySculpt is a challenge/demo preventive-care and stepped-care platform. These documents describe the current implementation, evaluation workflow, safety boundaries, and deferred production integrations. They are not clinical, legal, security, or deployment certification.

## Start here

- **[Jury demo guide](jury-demo-guide.md):** live portal URLs, corporate website, 100-user dataset, mobile preview, and six-step demonstration.
- **[Implementation summary](implementation-summary.md):** consolidated implementation history, architecture, limitations, and verification evidence.
- **[Local development](setup/local-development.md):** workspace setup and development commands.
- **[Demo deployment guide](setup/demo-deployment.md):** Docker preview, Azure Container Apps preparation, environment configuration, and production boundaries.

## Current documentation

| Area | Purpose |
|---|---|
| `architecture/` | System design and design constraints |
| `frontend/`, `backend/`, `data/` | Implementation guidance |
| `setup/` | Local setup and environment reference |
| `cloud/` | UAE deployment planning and checklist |
| `security/` | Compliance posture and threat model |
| `operations/` | Runbooks and observability |
| `decisions/` | Architecture decision records |
| `requirements/` | Coverage and historical-requirement traceability |
| `not-using/` | Deliberately deferred capabilities |
| `archive/` | Historical planning, superseded documents, and generated artifacts |

## Archive policy

Superseded material is retained rather than deleted. Historical mission prompts, planning notes, and phase instructions are in [`archive/historical-planning/`](archive/historical-planning/); they are historical context, not current requirements or completion evidence. See [`archive/README.md`](archive/README.md) for provenance.

For the current jury demo, begin at **http://localhost:3000/en/corporate** or follow the [jury demo guide](jury-demo-guide.md).
