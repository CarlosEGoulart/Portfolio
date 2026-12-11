#!/usr/bin/env bash
# Builda o SPA (dist/) dentro de um container Node.
#
# Por que: `dist/` é gitignored (não vai para o repositório) e o Nginx do
# host serve esse diretório. Como o deploy chega por SSH forçado (sem
# possibilidade de rsync de artefatos), o build roda na própria VPS — o
# host não precisa de Node instalado.
#
# Usado por deploy/deploy.sh e deploy/bootstrap.sh.
set -euo pipefail

DEPLOY_PATH="${DEPLOY_PATH:-/var/www/html/Portfolio}"
NODE_IMAGE="${NODE_IMAGE:-node:22-alpine}"
NPM_CACHE_DIR="${NPM_CACHE_DIR:-$HOME/.cache/portfolio-npm}"

cd "$DEPLOY_PATH"

[ -f package-lock.json ] || { echo "ERRO: package-lock.json ausente em $DEPLOY_PATH" >&2; exit 1; }
[ -f package.json ] || { echo "ERRO: package.json ausente em $DEPLOY_PATH" >&2; exit 1; }

mkdir -p "$NPM_CACHE_DIR"

echo "==> Frontend: npm ci + vite build (${NODE_IMAGE})"
# --user mantém os arquivos (dist/, node_modules/) com o dono do checkout;
# npm_config_cache aponta para um diretório do host para reaproveitar cache.
docker run --rm \
    --user "$(id -u):$(id -g)" \
    -e HOME=/tmp \
    -e npm_config_cache=/npmcache \
    -e npm_config_update_notifier=false \
    -e CI=true \
    -v "$PWD":/app \
    -v "$NPM_CACHE_DIR":/npmcache \
    -w /app \
    "$NODE_IMAGE" \
    sh -c 'npm ci --no-audit --no-fund && npm run build'

[ -f dist/index.html ] || { echo "ERRO: dist/index.html não foi gerado" >&2; exit 1; }

bundle="$(grep -oE 'assets/index-[A-Za-z0-9_-]+\.js' dist/index.html | head -1 || true)"
[ -n "$bundle" ] && [ -f "dist/$bundle" ] \
    || { echo "ERRO: bundle assets/index-*.js ausente em dist/" >&2; exit 1; }

echo "==> dist/ pronto: $bundle"
