#!/usr/bin/env bash
# ==============================================================================
# TherapySculpt - on-box redeploy helper (run ON the EC2 host from the repo).
#
#   ./scripts/aws/deploy.sh            # pull latest branch, rebuild, restart
#   ./scripts/aws/deploy.sh --no-pull  # rebuild from current checkout only
# ==============================================================================
set -euo pipefail

cd "$(dirname "$0")/../.."
COMPOSE_FILE="docker-compose.aws.yml"
REPO_BRANCH="${REPO_BRANCH:-dev#v.1}"

if [ "${1:-}" != "--no-pull" ]; then
  echo "==> Pulling latest '$REPO_BRANCH'"
  git fetch --all
  git reset --hard "origin/${REPO_BRANCH}"
fi

echo "==> Building and restarting stack"
docker compose -f "$COMPOSE_FILE" up -d --build

echo "==> Applying schema + seeding (idempotent)"
docker compose -f "$COMPOSE_FILE" --profile tools run --rm db-migrate || \
  echo "WARN: db-migrate failed; API will fall back to the offline dataset."

echo "==> Status"
docker compose -f "$COMPOSE_FILE" ps
