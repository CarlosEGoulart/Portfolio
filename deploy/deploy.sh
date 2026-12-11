#!/usr/bin/env bash
# Deploy do Portfolio — executado na VPS pelo GitHub Actions (forced
# command da chave portfolio-ci) ou manualmente. Idempotente; falha em
# qualquer gate.
set -euo pipefail

DEPLOY_PATH="${DEPLOY_PATH:-/var/www/html/Portfolio}"
DOMAIN="${DOMAIN:-carlosgoulart.stream}"
APP_PORT="${APP_PORT:-8001}"

cd "$DEPLOY_PATH"

log() { echo "==> $*"; }
die() { echo "ERRO: $*" >&2; exit 1; }

# ---------------------------------------------------------------- working tree
log "Verificando working tree"
if [ -n "$(git status --porcelain)" ]; then
    git status --short
    die "working tree sujo — nada será atualizado"
fi

# ------------------------------------------------------------------- atualizar
log "git pull --ff-only origin main"
git pull --ff-only origin main

# ----------------------------------------------------------------- frontend
# dist/ é gitignored (não vai para o git): o SPA é buildado na VPS.
log "Build do frontend (dist/)"
bash deploy/build-frontend.sh

# -------------------------------------------------------------------- backup
log "Backup do SQLite"
if [ -f backend/storage/database.sqlite ]; then
    mkdir -p data/backups
    cp backend/storage/database.sqlite \
        "data/backups/backup-$(date +%Y%m%d-%H%M%S).sqlite"
    # mantém apenas os 10 backups mais recentes
    ls -1t data/backups/backup-*.sqlite 2>/dev/null \
        | tail -n +11 \
        | xargs -r rm -f
fi

# --------------------------------------------------------------------- build
log "docker compose build app"
docker compose build app

log "docker compose up -d --force-recreate app"
docker compose up -d --force-recreate app

log "Aguardando PHP-FPM"
for _ in $(seq 1 30); do
    if docker compose exec -T app pgrep -x php-fpm >/dev/null 2>&1; then
        break
    fi
    sleep 2
done
docker compose exec -T app pgrep -x php-fpm >/dev/null 2>&1 \
    || die "PHP-FPM não subiu"

# --------------------------------------------------------------------- gates
log "Gates locais (127.0.0.1:${APP_PORT})"

code="$(curl -s -o /dev/null -w '%{http_code}' "http://127.0.0.1:${APP_PORT}/up")"
[ "$code" = "200" ] || die "GET /up -> $code (esperado 200)"

body="$(curl -fsS "http://127.0.0.1:${APP_PORT}/api/posts")"
echo "$body" | grep -q '"data"' || die "GET /api/posts sem campo data"

code="$(curl -s -o /dev/null -w '%{http_code}' "http://127.0.0.1:${APP_PORT}/admin/login")"
[ "$code" = "200" ] || die "GET /admin/login -> $code (esperado 200)"

html="$(curl -fsS "http://127.0.0.1:${APP_PORT}/")"
bundle="$(echo "$html" | grep -oE 'assets/index-[A-Za-z0-9_-]+\.js' | head -1)"
[ -n "$bundle" ] || die "HTML sem bundle assets/index-*.js"
[ -f "dist/$bundle" ] || die "bundle servido ($bundle) não existe no dist/ local (stale)"

log "Gates externos (https://${DOMAIN})"
code="$(curl -s -o /dev/null -w '%{http_code}' --max-time 15 "https://${DOMAIN}/up")"
[ "$code" = "200" ] || die "GET https://${DOMAIN}/up -> $code"

code="$(curl -s -o /dev/null -w '%{http_code}' --max-time 15 "https://goski.${DOMAIN}/")"
[ "$code" = "200" ] || die "GOSKI regrediu: GET https://goski.${DOMAIN}/ -> $code"

# ------------------------------------------------------------------- limpeza
log "Limpando imagens órfãs"
docker image prune -f >/dev/null

log "Deploy concluído com sucesso"
