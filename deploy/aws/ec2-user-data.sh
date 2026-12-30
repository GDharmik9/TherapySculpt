#!/usr/bin/env bash
# ==============================================================================
# TherapySculpt - EC2 first-boot bootstrap (cloud-init / user-data)
# Region target: ap-south-1 (Mumbai). Runs on Ubuntu 22.04 LTS (arm64).
#
# What it does:
#   1. Installs Docker Engine + Compose plugin + git.
#   2. Adds a 4 GB swap file (safety margin for Next.js builds on small hosts).
#   3. Clones the repository and generates a secure random .env.
#   4. Builds and starts the full stack with deploy/aws/docker-compose.yml.
#   5. Pushes the Prisma schema and seeds synthetic demo data (one-off).
#
# Override REPO_URL / REPO_BRANCH via the provisioning script if needed.
# Log: /var/log/therapysculpt-bootstrap.log
# ==============================================================================
set -euo pipefail
exec > >(tee -a /var/log/therapysculpt-bootstrap.log) 2>&1

REPO_URL="${REPO_URL:-https://github.com/GDharmik9/TherapySculpt.git}"
REPO_BRANCH="${REPO_BRANCH:-dev#v.1}"
APP_DIR="${APP_DIR:-/opt/therapysculpt}"

echo "==> TherapySculpt bootstrap starting $(date -u)"
export DEBIAN_FRONTEND=noninteractive

# --- 1. Swap (helps small ARM instances survive image builds) ----------------
if [ ! -f /swapfile ]; then
  echo "==> Creating 4 GB swap file"
  fallocate -l 4G /swapfile || dd if=/dev/zero of=/swapfile bs=1M count=4096
  chmod 600 /swapfile
  mkswap /swapfile
  swapon /swapfile
  echo '/swapfile none swap sw 0 0' >> /etc/fstab
  sysctl -w vm.swappiness=10 || true
fi

# --- 2. Base packages --------------------------------------------------------
echo "==> Installing base packages"
apt-get update -y
apt-get install -y ca-certificates curl git openssl

# --- 3. Docker Engine + Compose plugin --------------------------------------
if ! command -v docker >/dev/null 2>&1; then
  echo "==> Installing Docker"
  install -m 0755 -d /etc/apt/keyrings
  curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
  chmod a+r /etc/apt/keyrings/docker.asc
  ARCH="$(dpkg --print-architecture)"
  CODENAME="$(. /etc/os-release && echo "${VERSION_CODENAME}")"
  echo "deb [arch=${ARCH} signed-by=/etc/apt/keyrings/docker.asc] https://download.docker.com/linux/ubuntu ${CODENAME} stable" \
    > /etc/apt/sources.list.d/docker.list
  apt-get update -y
  apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
  systemctl enable --now docker
  usermod -aG docker ubuntu || true
fi

# --- 4. Fetch the application ------------------------------------------------
echo "==> Fetching repository"
mkdir -p "$APP_DIR"
if [ ! -d "$APP_DIR/.git" ]; then
  git clone --branch "$REPO_BRANCH" --depth 1 "$REPO_URL" "$APP_DIR"
else
  git -C "$APP_DIR" fetch --all
  git -C "$APP_DIR" reset --hard "origin/${REPO_BRANCH}"
fi

# --- 5. Generate .env with a strong random PostgreSQL password ---------------
cd "$APP_DIR"
if [ ! -f .env ]; then
  echo "==> Generating .env from template"
  cp deploy/aws/.env.aws.example .env
  PG_PW="$(openssl rand -hex 16)"
  # Replaces the placeholder in BOTH POSTGRES_PASSWORD and DATABASE_URL.
  sed -i "s|CHANGE_ME_use_a_long_random_password|${PG_PW}|g" .env
fi

# --- 6. Build + start the stack ---------------------------------------------
echo "==> Building and starting containers (this can take 20-40 minutes on first run)"
docker compose -f deploy/aws/docker-compose.yml --env-file .env up -d --build

# --- 7. Push schema + seed synthetic data (idempotent) -----------------------
echo "==> Running Prisma schema push + synthetic seed"
docker compose -f deploy/aws/docker-compose.yml --env-file .env --profile tools run --rm db-migrate || \
  echo "WARN: db-migrate failed; API will fall back to the offline dataset."

echo "==> TherapySculpt bootstrap complete $(date -u)"
