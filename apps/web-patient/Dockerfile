# ==============================================================================
# TherapySculpt - Production Web Patient Dockerfile
# Stack: Next.js 15 App Router | Node.js 20 Alpine | Turborepo | pnpm
# Standalone Output Build with Public Environment Args
# ==============================================================================

# 1. Base Image
FROM node:20-alpine AS base
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
ENV TURBO_TELEMETRY_DISABLED=1
ENV DO_NOT_TRACK=1
RUN corepack enable && corepack prepare pnpm@9.15.0 --activate

# 2. Prune Workspace
FROM base AS pruner
RUN apk add --no-cache libc6-compat
WORKDIR /app
RUN npm install -g turbo@^2
COPY . .
RUN turbo prune @therapy-sculpt/web-patient --docker

# 3. Builder
FROM base AS builder
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Install dependencies from pruned lockfile and preserve npmrc
COPY --from=pruner /app/.npmrc* ./
COPY --from=pruner /app/out/json/ .
COPY --from=pruner /app/out/pnpm-lock.yaml ./pnpm-lock.yaml
RUN pnpm install --frozen-lockfile=false

# Copy pruned source files & shared config packages
COPY --from=pruner /app/out/full/ .
COPY --from=pruner /app/packages/config ./packages/config
COPY --from=pruner /app/packages/config ./packages/config
COPY --from=pruner /app/apps/mobile-patient/dist-web ./apps/mobile-patient/dist-web
COPY --from=pruner /app/apps/web-patient/public ./apps/web-patient/public


# Public build-time arguments (inlined by Next.js compiler)
ARG NEXT_PUBLIC_API_URL
ARG NEXT_PUBLIC_CLINICIAN_APP_URL=http://localhost:3001
ARG NEXT_PUBLIC_ADMIN_APP_URL=http://localhost:3002
ARG NEXT_PUBLIC_PATIENT_APP_URL=http://localhost:3000
ARG NEXT_PUBLIC_CORPORATE_URL=http://localhost:3000/en/corporate
ARG NEXT_PUBLIC_MOBILE_PREVIEW_URL=/mobile/
ARG NEXT_PUBLIC_UAE_REGION=uaenorth
ENV NEXT_PUBLIC_API_URL=$NEXT_PUBLIC_API_URL
ENV NEXT_PUBLIC_CLINICIAN_APP_URL=$NEXT_PUBLIC_CLINICIAN_APP_URL
ENV NEXT_PUBLIC_ADMIN_APP_URL=$NEXT_PUBLIC_ADMIN_APP_URL
ENV NEXT_PUBLIC_PATIENT_APP_URL=$NEXT_PUBLIC_PATIENT_APP_URL
ENV NEXT_PUBLIC_CORPORATE_URL=$NEXT_PUBLIC_CORPORATE_URL
ENV NEXT_PUBLIC_MOBILE_PREVIEW_URL=$NEXT_PUBLIC_MOBILE_PREVIEW_URL
ENV NEXT_PUBLIC_UAE_REGION=$NEXT_PUBLIC_UAE_REGION
ENV NEXT_TELEMETRY_DISABLED=1

# Package the verified Expo companion for same-origin /mobile/ serving.
RUN mkdir -p apps/web-patient/public/mobile && cp -R apps/mobile-patient/dist-web/. apps/web-patient/public/mobile/

# Build web-patient standalone bundle
RUN npx turbo run build --filter=@therapy-sculpt/web-patient...

# 4. Production Runner
FROM node:20-alpine AS runner
RUN apk add --no-cache libc6-compat dumb-init
WORKDIR /app

# Non-root user for container security hardening
RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

# Copy static assets and standalone build output
COPY --from=builder /app/apps/web-patient/public ./apps/web-patient/public
COPY --from=builder --chown=nextjs:nodejs /app/apps/web-patient/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/apps/web-patient/.next/static ./apps/web-patient/.next/static

USER nextjs

ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"
ENV NEXT_TELEMETRY_DISABLED=1
ENV UAE_REGION=uaenorth

EXPOSE 3000

ENTRYPOINT ["/usr/bin/dumb-init", "--"]
CMD ["node", "apps/web-patient/server.js"]
