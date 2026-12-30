# TherapySculpt — AWS deployment (India, single-host)

This guide deploys the corporate website and the full working product to **AWS
`ap-south-1` (Mumbai)** on **one EC2 instance**, with **self-hosted PostgreSQL
and Redis inside Docker**. Database cost is **$0** — there is no Amazon RDS or
ElastiCache.

> Jurisdiction note: the platform is now an **India** deployment (emergency
> routing already defaults to **112 / Tele-MANAS 14416**; personas and cities are
> Indian). Region `ap-south-1` keeps data in India. This is a synthetic-data
> demo, not a certified clinical production system — see the disclaimers in the
> repository root.

## Why this shape (vs. the ~$200/mo Azure bill)

The previous Azure bill was driven mostly by **managed Redis (Redis Enterprise)**
and **always-on Container Apps**, not the app itself. This AWS design removes
every expensive managed data service:

| Component | Azure before | AWS now (Option A) | Cost |
|---|---|---|---|
| Relational DB | PostgreSQL Flexible Server | **PostgreSQL 16 container** | **$0** |
| Cache/queue | Managed Redis (Balanced) | **Redis 7 container** | **$0** |
| Compute | 4 Container Apps (min 1) | 1 EC2 (`t4g.medium`) | ~$0 in free plan/credits, then ~$24/mo |
| TLS | Container Apps ingress | **Caddy (Let's Encrypt)** | **$0** |
| Registry | ACR Basic | local images on the box | **$0** |
| DNS | — | Route 53 hosted zones | ~$1/mo |
| Public IPv4 | included | Elastic IP | ~$3.6/mo |

**Total: ~$0 for the first 6–12 months (Free plan / credits), then roughly
$25–30/mo**, with the **database line item permanently $0**.

`t4g.small` (2 GB) also fits the 750-hour free allocation but is tight when
building 5 Next.js images; use it only if you build elsewhere and pull images.

## Architecture

```
                    Route 53 (therapysculpt.in / .tech)
                                   |
                        Elastic IP -> EC2 t4g in ap-south-1
                                   |
             +---------------------+----------------------+
             |             Caddy :80/:443 (auto TLS)       |
             +--+----------+-----------+----------+---------+
                |          |           |          |         |
      therapysculpt.in    patient.  clinician. admin.   api.
                |          |           |          |         |
         web-corporate  web-patient web-clinician web-admin  api-server
             :3004         :3000       :3000        :3000      :4000
                                   |                         |
                             postgres :5432 <----+   redis :6379
                             (data volume)       +--- (cache volume)
```

### Hostname → service map

| Domain | Service | Port |
|---|---|---|
| `therapysculpt.in`, `www.therapysculpt.in` | `web-corporate` | 3004 |
| `patient.therapysculpt.tech` | `web-patient` (serves `/mobile/`) | 3000 |
| `clinician.therapysculpt.tech` | `web-clinician` | 3000 |
| `admin.therapysculpt.tech` | `web-admin` | 3000 |
| `api.therapysculpt.tech` | `api-server` | 4000 |

## Files added for AWS

| Path | Purpose |
|---|---|
| `deploy/aws/docker-compose.yml` | Full stack: postgres, redis, api, 4 web apps, caddy, optional workers, db tool |
| `deploy/aws/Caddyfile` | Reverse proxy + automatic HTTPS + hostname routing |
| `deploy/aws/.env.aws.example` | Environment template (copy to repo-root `.env`) |
| `deploy/aws/db-tasks.Dockerfile` | One-off image that runs `prisma db push` + seed |
| `deploy/aws/provision-ec2.ps1` | Creates key pair, security group, EC2, Elastic IP (PowerShell/AWS CLI) |
| `deploy/aws/ec2-user-data.sh` | First-boot bootstrap (Docker, swap, clone, build, seed) |
| `deploy/aws/deploy.sh` | On-box redeploy (pull, rebuild, restart) |

## Prerequisites

1. **AWS CLI v2** installed and configured (`aws configure`) with permissions for
   EC2, SSM (public parameters), and Elastic IP. Verify: `aws sts get-caller-identity`.
2. **Route 53** (or your DNS provider) able to add A records for `therapysculpt.in`
   and `therapysculpt.tech`.
3. The GitHub repo reachable from the EC2 host (public repo, or add a deploy token
   for a private repo).
4. For a private repo, edit `REPO_URL` in the user-data / provision parameters.

## Step 1 — Provision the instance

Run from the repository root in **PowerShell**:

```powershell
# t4g.small is the free-plan option; t4g.medium (4 GB) is the recommended default
.\deploy\aws\provision-ec2.ps1 -Region ap-south-1 -InstanceType t4g.medium
```

This creates the key pair (`therapysculpt-key.pem`), a security group
(SSH from your IP; 80/443 open), one Ubuntu 22.04 arm64 instance, and an
Elastic IP. **Copy the printed Elastic IP.**

## Step 2 — Wait for the first-boot build

First boot installs Docker, adds swap, clones the repo, generates a random
PostgreSQL password, builds 6 images, starts the stack, then pushes the schema
and seeds synthetic data. **This takes 20–40 minutes.**

```bash
ssh -i therapysculpt-key.pem ubuntu@<ELASTIC_IP> 'tail -f /var/log/therapysculpt-bootstrap.log'
```

Wait for the line `TherapySculpt bootstrap complete`.

## Step 3 — Point DNS at the Elastic IP

Add these **A records** (Route 53 or your registrar) — all to the Elastic IP:

| Record | Type | Value |
|---|---|---|
| `therapysculpt.in` | A | `<ELASTIC_IP>` |
| `www.therapysculpt.in` | A | `<ELASTIC_IP>` |
| `patient.therapysculpt.tech` | A | `<ELASTIC_IP>` |
| `clinician.therapysculpt.tech` | A | `<ELASTIC_IP>` |
| `admin.therapysculpt.tech` | A | `<ELASTIC_IP>` |
| `api.therapysculpt.tech` | A | `<ELASTIC_IP>` |

Caddy requests TLS certificates automatically once DNS resolves. Give it a few
minutes after DNS propagates.

## Step 4 — Verify

```bash
curl -fsS "https://api.therapysculpt.tech/health"
curl -fsS "https://api.therapysculpt.tech/demo/summary"
curl -fsS "https://patient.therapysculpt.tech/en/corporate"
curl -fsS "https://patient.therapysculpt.tech/mobile/"
curl -fsS "https://clinician.therapysculpt.tech/en/triage-board"
curl -fsS "https://admin.therapysculpt.tech/en/audit-ledger"
curl -fsS "https://therapysculpt.in"
```

`/demo/summary` should report **100 users, 96 patients, 193 audit events, 24 per
tier**, with `source` = `POSTGRES_DEMO` (persisted) or `OFFLINE_DEMO` (fallback).

## Step 5 — Database (schema + seed)

The bootstrap runs this automatically. To run it manually after a schema change:

```bash
ssh -i therapysculpt-key.pem ubuntu@<ELASTIC_IP>
cd /opt/therapysculpt
docker compose -f deploy/aws/docker-compose.yml --profile tools run --rm db-migrate
```

## Database load — design notes

- The demo dataset is **100 users / 193 audit events** (~a few hundred KB). It
  fits entirely in PostgreSQL `shared_buffers` (256 MB), so reads are served from
  RAM after the first access.
- `packages/database/src/demo-cache.ts` caches the dataset in Redis for **60 s**,
  collapsing database reads to **~1 per minute regardless of concurrent visitors**.
- To render the public product with **zero database reads**, set
  `DEMO_DATA_SOURCE=offline` in `.env` and restart — the API then serves the
  deterministic dataset directly (`source` = `OFFLINE_DEMO`).
- The real scaling constraint is Next.js SSR CPU/RAM, not PostgreSQL. If needed,
  raise the instance size before touching the database.

## Day-2 operations (on the EC2 host)

```bash
cd /opt/therapysculpt

# Redeploy after a code push (pull + rebuild + restart + reseed)
./deploy/aws/deploy.sh

# Rebuild from the current checkout only (no pull)
./deploy/aws/deploy.sh --no-pull

# Status / logs
docker compose -f deploy/aws/docker-compose.yml ps
docker compose -f deploy/aws/docker-compose.yml logs -f caddy api-server

# Enable background workers (off by default to save memory)
docker compose -f deploy/aws/docker-compose.yml --profile workers up -d
```

Rebuild a single app only:

```bash
docker compose -f deploy/aws/docker-compose.yml up -d --build web-patient
```

## Database backup & restore (self-hosted)

```bash
# Backup
docker compose -f deploy/aws/docker-compose.yml exec -T postgres \
  pg_dump -U tsadmin therapysculpt | gzip > backup-$(date +%F).sql.gz

# Restore
gunzip -c backup-YYYY-MM-DD.sql.gz | \
  docker compose -f deploy/aws/docker-compose.yml exec -T postgres \
  psql -U tsadmin therapysculpt
```

## Cost control

- **Database + cache are $0** (containers, no RDS/ElastiCache).
- Use `t4g.small` for the free-plan window; move to `t4g.medium` only if builds
  or traffic need it.
- Set an **AWS Budgets** alert (e.g. $10) so an unexpected line item cannot grow
  silently — this is the guardrail the previous $200 month lacked.
- Monitor the **EC2 → Elastic IP** line (~$3.6/mo) and Route 53 zones (~$1/mo).
- To take the demo offline cheaply, stop the instance
  (`aws ec2 stop-instances --instance-ids <id>`); storage + EIP still bill
  slightly. Delete the Elastic IP if you no longer need the fixed address.

## Troubleshooting

| Symptom | Cause / fix |
|---|---|
| TLS not issued by Caddy | DNS not pointing at the Elastic IP yet; Caddy retries automatically. Check `docker compose logs caddy`. |
| `POSTGRES_PASSWORD` error on `up` | `.env` missing or the placeholder was not replaced. Re-run the bootstrap or set it manually. |
| `403` from the API | Origin not in `CORS_ALLOWED_ORIGINS`; add the portal origin and restart `api-server`. |
| Product shows `OFFLINE_DEMO` | Expected fallback when the DB is empty/unreachable; run `db-migrate`. |
| Build fails / OOM on `t4g.small` | Swap is created by the bootstrap; if it still fails, rebuild on `t4g.medium`. |
| Branch `dev#v.1` not found | The `#` must be quoted in shell/git; the scripts already quote it. |

## Migration notes (UAE → India)

- Region is now **`ap-south-1` (Mumbai)**; `UAE_REGION`/`NEXT_PUBLIC_UAE_REGION`
  are only cosmetic labels and are set to `apsouth1` here. Crisis routing already
  defaults to India (`packages/clinical-core/src/crisis.ts`).
- Deep UAE branding (Emirates ID, Malaffi/NABIDH HIE, DoH ADHICS v2, 25-year
  retention) still exists in the schema, docs, and compliance copy. Relabelling
  to India-specific equivalents (DPDP Act 2023, ABDM) is a **separate content /
  schema workstream** and is not required to deploy this demo.
- `Clock` timezone is set to `Asia/Kolkata` in the AWS stack.

