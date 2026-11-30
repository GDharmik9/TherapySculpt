## Current public application URL variables

| Variable | Local development default | Docker preview default |
|---|---|---|
| `NEXT_PUBLIC_PATIENT_APP_URL` | `http://localhost:3000` | `http://localhost:3000` |
| `NEXT_PUBLIC_CLINICIAN_APP_URL` | `http://localhost:3101` | `http://localhost:3001` |
| `NEXT_PUBLIC_ADMIN_APP_URL` | `http://localhost:3103` | `http://localhost:3002` |
| `NEXT_PUBLIC_CORPORATE_URL` | Patient `/en/corporate` | `http://localhost:3000/en/corporate` |
| `NEXT_PUBLIC_API_URL` | `http://localhost:4000` | `http://localhost:4000` |
| `NEXT_PUBLIC_MOBILE_PREVIEW_URL` | `/mobile/` | `/mobile/` |

`NEXT_PUBLIC_*` values are compiled into Next.js output; changing them requires an image rebuild. `CORS_ALLOWED_ORIGINS` must list browser-facing portal origins, not internal Docker names. `DATABASE_URL` enables PostgreSQL; without it the demo intentionally uses deterministic offline data.
### Shared application infrastructure (2026-11-30)

- Patient (**3000**), Clinician (**3101**), Governance (**3103**), API (**4000**); Docker uses **3000/3001/3002**.
- `packages/ui-kit/src/demo-urls.ts` centralizes public URLs; Patient hosts `/en/corporate` and Expo web at `/mobile/`.
- Prisma/PostgreSQL provides persistence; `packages/demo-data` provides deterministic offline fallback.
- Clinical scoring/crisis decisions remain deterministic; demo links are not authentication.

---

## Previous version

_Preserved original content from before the 2026-11-30 infrastructure documentation update._

# Environment reference

- `DATABASE_URL`: PostgreSQL connection for a reviewed non-production environment.
- `APP_REGION`: approved UAE deployment region, expected to be `uaenorth` in this scaffold.
- `NODE_ENV`: local/test/deployment environment marker.

Values are placeholders only. Secrets belong in an approved secret store. Do not add real patient identifiers, credentials, or external facility contacts to this repository.