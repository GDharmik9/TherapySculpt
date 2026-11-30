## Current local application startup

After `pnpm install --frozen-lockfile`, start each surface in a separate terminal:

```bash
pnpm --dir apps/web-patient dev
pnpm --dir apps/web-clinician dev
pnpm --dir apps/web-admin dev
pnpm --dir apps/api-server exec tsx src/main.ts
```

The first three scripts pin ports **3000, 3101, and 3103**. The API defaults to **4000**. Open `http://localhost:3000/en/corporate` for the product/demo directory and `http://localhost:3000/mobile/` for the packaged Expo web companion.

Use `DATABASE_URL` for PostgreSQL-backed data; otherwise the API uses the deterministic offline generator. See `demo-deployment.md` for Docker/Azure commands and `../jury-demo-guide.md` for seeding and jury workflow.
### Shared application infrastructure (2026-11-30)

- Patient (**3000**), Clinician (**3101**), Governance (**3103**), API (**4000**); Docker uses **3000/3001/3002**.
- `packages/ui-kit/src/demo-urls.ts` centralizes public URLs; Patient hosts `/en/corporate` and Expo web at `/mobile/`.
- Prisma/PostgreSQL provides persistence; `packages/demo-data` provides deterministic offline fallback.
- Clinical scoring/crisis decisions remain deterministic; demo links are not authentication.

---

## Previous version

_Preserved original content from before the 2026-11-30 infrastructure documentation update._

# Local development

1. Use Node.js 20+ and pnpm 9+.
2. Install dependencies with `pnpm install`.
3. Run `pnpm test:clinical`.
4. Run `pnpm build`.
5. Use deployment-specific environment files based on `.env.example`; never commit secrets or real patient data.

The Ollama process is not part of clinical scoring and must not be used to calculate scores or risk tiers.