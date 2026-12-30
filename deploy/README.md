# `deploy/` — cloud & hosting deployment files (single place)

All provider-specific deployment scripts, compose stacks, and templates live here
so the repository root stays clean. Nothing cloud-specific should be added
elsewhere.

```
deploy/
├── aws/     # AWS single-host (India / ap-south-1) — Option A
└── azure/   # Azure Container Apps (UAE North) — legacy scaffold
```

## Which provider?

| Provider | Folder | Region | Data layer | Cost note |
|---|---|---|---|---|
| **AWS (current)** | [`aws/`](aws/) | `ap-south-1` (Mumbai) | Self-hosted Postgres + Redis containers | **Database $0** (no RDS/ElastiCache) |
| **Azure (legacy)** | [`azure/`](azure/) | `uaenorth` | Managed PostgreSQL + Managed Redis | ~$200/mo observed — retained below |

Full AWS runbook: [`../docs/setup/aws-deployment.md`](../docs/setup/aws-deployment.md).

## `deploy/aws/`

| File | Purpose |
|---|---|
| `docker-compose.yml` | Full stack: postgres, redis, api-server, 4 web apps, caddy, optional workers, `db-migrate` tool |
| `Caddyfile` | Reverse proxy + automatic Let's Encrypt HTTPS + hostname routing |
| `.env.aws.example` | Environment template (copy to the repo-root `.env`) |
| `db-tasks.Dockerfile` | One-off image that runs `prisma db push` + synthetic seed |
| `provision-ec2.ps1` | Creates key pair, security group, EC2 instance, Elastic IP |
| `ec2-user-data.sh` | First-boot bootstrap (Docker, swap, clone, build, seed) |
| `deploy.sh` | On-box redeploy (pull, rebuild, restart, reseed) |

> The AWS compose lives in `deploy/aws/` but builds from the **repo root** context
> (`../..`), so it can reference `apps/` and `services/` directly. Run it as:
> `docker compose -f deploy/aws/docker-compose.yml up -d --build`

## `deploy/azure/`

| File | Purpose |
|---|---|
| `deploy-azure.sh` / `deploy-azure.ps1` | Core Azure infra + image build/push + Container Apps deploy |
| `deploy-azure-production.sh` / `.ps1` | Thin production entrypoint (custom domains) |
| `deploy-azure-development.sh` / `.ps1` | Thin development entrypoint (isolated resources) |

The `*-production.*` / `*-development.*` entrypoints set environment variables and
then call `deploy-azure.*` from the same folder.

## Adding a new provider

1. Create `deploy/<provider>/` with that provider's compose/scripts/templates.
2. Keep provider names lowercase; do not put provider files at the repo root.
3. Add a row to the table above and a section to this file.
4. Add a runbook under `docs/setup/` if the steps are non-trivial.
