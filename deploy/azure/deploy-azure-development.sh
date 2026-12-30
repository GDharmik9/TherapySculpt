#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd -- "${SCRIPT_DIR}/../.." && pwd)"
cd "${REPO_ROOT}"

# Isolated dev resources and ACA-generated URLs let the team validate before
# promoting a build to the production custom domains.
export RESOURCE_GROUP="${THERAPYSCULPT_DEV_RESOURCE_GROUP:-rg-therapysculpt-dev-uaenorth}"
export ACR_NAME="${THERAPYSCULPT_DEV_ACR_NAME:-acrtherapysculptdevuae}"
export POSTGRES_SERVER="${THERAPYSCULPT_DEV_POSTGRES_SERVER:-psql-therapysculpt-dev-uaenorth}"
export POSTGRES_DB="${THERAPYSCULPT_DEV_POSTGRES_DB:-therapysculptdev}"
export REDIS_NAME="${THERAPYSCULPT_DEV_REDIS_NAME:-redis-therapysculpt-dev-uaenorth}"
export LOG_ANALYTICS_WS="${THERAPYSCULPT_DEV_LOG_ANALYTICS_WS:-log-therapysculpt-dev-uaenorth}"
export CONTAINER_APPS_ENV="${THERAPYSCULPT_DEV_CONTAINER_APPS_ENV:-cae-therapysculpt-dev-uaenorth}"
export PUBLIC_URL_MODE=aca-ingress

# Do not inherit public image-build URL overrides into the dev environment.
unset NEXT_PUBLIC_API_URL NEXT_PUBLIC_PATIENT_APP_URL NEXT_PUBLIC_CLINICIAN_APP_URL
unset NEXT_PUBLIC_ADMIN_APP_URL NEXT_PUBLIC_CORPORATE_URL

exec bash "${SCRIPT_DIR}/deploy-azure.sh" "$@"