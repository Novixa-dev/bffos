#!/usr/bin/env bash
set -euo pipefail

APP_DIR="${APP_DIR:-/opt/bffos}"
APP_IMAGE="${APP_IMAGE:-ghcr.io/novixa-dev/bffos}"
APP_TAG="${APP_TAG:-latest}"
APP_PORT="${APP_PORT:-3140}"
NGINX_CONTAINER="${NGINX_CONTAINER:-mailcowdockerized-nginx-mailcow-1}"
NGINX_CONF_TARGET="/opt/mailcow-dockerized/data/conf/nginx/bffos.conf"
INCOMING_DIR="${APP_DIR}/incoming"

echo "==> Deploying ${APP_IMAGE}:${APP_TAG} to ${APP_DIR} (loopback port ${APP_PORT})"

cd "${APP_DIR}"

# 1. Sync compose file from incoming staging directory if present
if [[ -f "${INCOMING_DIR}/docker-compose.prod.yml" ]]; then
  cp "${INCOMING_DIR}/docker-compose.prod.yml" "${APP_DIR}/docker-compose.yml"
fi

# 2. Write .env atomically
cat > "${APP_DIR}/.env.tmp" <<EOF
APP_IMAGE=${APP_IMAGE}
APP_TAG=${APP_TAG}
APP_PORT=${APP_PORT}
EOF
chmod 600 "${APP_DIR}/.env.tmp"
mv "${APP_DIR}/.env.tmp" "${APP_DIR}/.env"

# 3. Safely update Nginx vhost if provided in incoming/
if [[ -f "${INCOMING_DIR}/bffos.mailcow.conf" ]]; then
  if [[ ! -f "${NGINX_CONF_TARGET}" ]] || ! cmp -s "${INCOMING_DIR}/bffos.mailcow.conf" "${NGINX_CONF_TARGET}"; then
    echo "==> Updating Nginx site configuration for bffos.novixa.dev"
    if [[ -f "${NGINX_CONF_TARGET}" ]]; then
      cp "${NGINX_CONF_TARGET}" "${APP_DIR}/bffos.conf.bak"
    fi
    cp "${INCOMING_DIR}/bffos.mailcow.conf" "${NGINX_CONF_TARGET}"

    if docker exec "${NGINX_CONTAINER}" nginx -t; then
      docker exec "${NGINX_CONTAINER}" nginx -s reload
      echo "==> Nginx reloaded successfully"
    else
      echo "!! Nginx config test failed — restoring backup"
      if [[ -f "${APP_DIR}/bffos.conf.bak" ]]; then
        cp "${APP_DIR}/bffos.conf.bak" "${NGINX_CONF_TARGET}"
      else
        rm -f "${NGINX_CONF_TARGET}"
      fi
      exit 1
    fi
  else
    echo "==> Nginx config unchanged; skipping reload"
  fi
fi

# 4. Pull the target image and roll out the container
echo "==> Pulling ${APP_IMAGE}:${APP_TAG}"
docker compose pull

echo "==> Starting updated container"
docker compose up -d --remove-orphans

# 5. Wait for local health check to pass
echo "==> Waiting for http://127.0.0.1:${APP_PORT}/health ..."
for i in $(seq 1 30); do
  if curl -fsS "http://127.0.0.1:${APP_PORT}/health" >/dev/null 2>&1; then
    echo "==> Health check passed on attempt ${i}"
    break
  fi
  if [[ "${i}" -eq 30 ]]; then
    echo "!! Health check failed after 30 attempts"
    docker compose logs --tail=50
    exit 1
  fi
  sleep 2
done

# 6. Clean up dangling images to keep disk usage tidy
docker image prune -f >/dev/null 2>&1 || true

echo "==> Deployment complete: ${APP_IMAGE}:${APP_TAG}"
