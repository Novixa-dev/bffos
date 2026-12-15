# BFFOS — Production Web Application

Production web application hosted at [https://bffos.novixa.dev](https://bffos.novixa.dev), built with **Next.js 16 (App Router + Turbopack)**, **React 19**, **Tailwind CSS 4**, and **GSAP**, containerized with Docker and deployed automatically via **GitHub Actions** to the Novixa VPS.

## Repository Structure

```text
.
├── frontend/                   # Next.js 16 application
│   ├── app/                    # App Router pages, components & /health endpoint
│   ├── public/                 # Static assets
│   ├── Dockerfile              # Multi-stage hardened production image (Node 22 + pnpm)
│   └── .dockerignore
├── deploy/
│   ├── docker-compose.prod.yml # Hardened VPS production stack
│   ├── nginx/
│   │   └── bffos.mailcow.conf  # Reverse proxy vhost for bffos.novixa.dev (Cloudflare Origin SSL)
│   └── scripts/
│       └── remote-deploy.sh    # Idempotent VPS rollout script with Nginx rollback & healthcheck
├── .github/workflows/
│   ├── ci.yml                  # PR / branch validation (lint, typecheck, build)
│   └── deploy.yml              # Main branch CI/CD -> GHCR -> VPS deploy -> live HTTPS check
└── docker-compose.yml          # Local Docker testing
```

## Local Development

```bash
cd frontend
pnpm install --frozen-lockfile
pnpm run dev
```

Or run the production Docker container locally:

```bash
docker compose up --build
# App available at http://localhost:3000 (healthcheck: http://localhost:3000/health)
```

## Production Architecture & CI/CD

- **Container Registry**: `ghcr.io/novixa-dev/bffos` (immutable `sha-<commit>` + `latest` tags)
- **VPS Directory**: `/opt/bffos` (dedicated non-root deploy user `bffos`)
- **Reverse Proxy**: Mailcow edge Nginx over isolated Docker network `bffos-edge` with Cloudflare Origin Certificate (`*.novixa.dev`)
- **Auto-Deploy**: Every push to `main` runs `lint` + `typecheck` -> builds & pushes the Docker image -> deploys to the VPS -> verifies `https://bffos.novixa.dev/health`.