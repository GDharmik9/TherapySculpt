# ==============================================================================
# TherapySculpt - one-off DB tool image (Prisma schema push + synthetic seed).
# Used only by the "db-migrate" service under the "tools" compose profile.
#   docker compose -f docker-compose.aws.yml --profile tools run --rm db-migrate
# ==============================================================================

FROM node:20-alpine AS pruner
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
ENV TURBO_TELEMETRY_DISABLED=1
RUN corepack enable && corepack prepare pnpm@9.15.0 --activate
RUN npm install -g turbo@^2
WORKDIR /app
COPY . .
RUN turbo prune @therapy-sculpt/database --docker

FROM node:20-alpine AS runner
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack enable && corepack prepare pnpm@9.15.0 --activate
RUN apk add --no-cache openssl libc6-compat bash
WORKDIR /app
COPY --from=pruner /app/.npmrc ./
COPY --from=pruner /app/out/json/ ./
COPY --from=pruner /app/out/pnpm-lock.yaml ./pnpm-lock.yaml
RUN pnpm install --frozen-lockfile=false
COPY --from=pruner /app/out/full/ ./

# Build workspace dependencies (demo-data, database, etc.) so their dist/
# outputs exist for the seed script (tsx runs TS sources but imports dist).
RUN npx turbo run build --filter=@therapy-sculpt/database...

# Push the schema, then seed the deterministic synthetic dataset.
CMD ["sh", "-lc", "pnpm --dir packages/database exec prisma db push --skip-generate && pnpm --dir packages/database run db:seed"]
