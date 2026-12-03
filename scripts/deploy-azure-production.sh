#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd -- "${SCRIPT_DIR}/.." && pwd)"
cd "${REPO_ROOT}"

# Public release: Next.js bakes these custom domains into the image at build time.
export RESOURCE_GROUP="${THERAPYSCULPT_PROD_RESOURCE_GROUP:-TherapySculpt}"
export ACR_NAME="${THERAPYSCULPT_PROD_ACR_NAME:-acrtherapysculptuae}"
export POSTGRES_SERVER="${THERAPYSCULPT_PROD_POSTGRES_SERVER:-psql-therapysculpt-uaenorth}"
export POSTGRES_DB="${THERAPYSCULPT_PROD_POSTGRES_DB:-therapysculpt}"
export REDIS_NAME="${THERAPYSCULPT_PROD_REDIS_NAME:-redis-therapysculpt-uaenorth}"
export LOG_ANALYTICS_WS="${THERAPYSCULPT_PROD_LOG_ANALYTICS_WS:-log-therapysculpt-uaenorth}"
export CONTAINER_APPS_ENV="${THERAPYSCULPT_PROD_CONTAINER_APPS_ENV:-cae-therapysculpt-uaenorth}"
export PUBLIC_URL_MODE=custom
export NEXT_PUBLIC_API_URL="${NEXT_PUBLIC_API_URL:-https://api.therapysculpt.tech}"
export NEXT_PUBLIC_PATIENT_APP_URL="${NEXT_PUBLIC_PATIENT_APP_URL:-https://patient.therapysculpt.tech}"
export NEXT_PUBLIC_CLINICIAN_APP_URL="${NEXT_PUBLIC_CLINICIAN_APP_URL:-https://clinician.therapysculpt.tech}"
export NEXT_PUBLIC_ADMIN_APP_URL="${NEXT_PUBLIC_ADMIN_APP_URL:-https://admin.therapysculpt.tech}"
export NEXT_PUBLIC_CORPORATE_URL="${NEXT_PUBLIC_CORPORATE_URL:-https://therapysculpt.tech/en/corporate}"

exec bash "${SCRIPT_DIR}/deploy-azure.sh" "$@"