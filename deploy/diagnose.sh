#!/usr/bin/env bash
# Diagnóstico somente-leitura da VPS do Portfolio.
# Executado pelo workflow diagnose.yml através do forced command
# da chave portfolio-ci (modo "diagnose").
#
# Não altera nada: apenas imprime estado + resultado dos gates.
set -uo pipefail

DEPLOY_PATH="${DEPLOY_PATH:-/var/www/html/Portfolio}"
DOMAIN="${DOMAIN:-carlosgoulart.stream}"
APP_PORT="${APP_PORT:-8001}"

section() { printf '\n=== %s ===\n' "$*"; }

section "host"
date -u '+%Y-%m-%d %H:%M:%S UTC'
uptime

section "disco"
df -h / /var/lib/docker 2>/dev/null | grep -Ev '^Filesystem|tmpfs' || df -h /

section "docker"
docker ps --format '{{.Names}}\t{{.Status}}\t{{.Ports}}' 2>&1

section "portas (80/443/8000/8001/9001)"
ss -ltn 2>/dev/null | grep -E ':(80|443|8000|8001|9001)\s' || echo "(nenhuma)"

section "nginx"
sudo -n nginx -t 2>&1 || echo "nginx -t indisponível"
echo "--- vhosts ---"
grep -H 'server_name' /etc/nginx/sites-available/* 2>/dev/null || true

section "repositório"
if [ -d "$DEPLOY_PATH/.git" ]; then
    git -C "$DEPLOY_PATH" log --oneline -3
    echo "--- working tree ---"
    git -C "$DEPLOY_PATH" status --short || true
else
    echo "ainda não clonado em $DEPLOY_PATH"
fi

section "gates"
gate() {
    local label="$1" url="$2" expect="$3" code
    code="$(curl -s -o /dev/null -w '%{http_code}' --max-time 10 "$url" 2>/dev/null || echo 000)"
    if [ "$code" = "$expect" ]; then
        printf '  ✓ %-38s %s\n' "$label" "$code"
    else
        printf '  ✗ %-38s %s (esperado %s)\n' "$label" "$code" "$expect"
    fi
}
gate "http 127.0.0.1:${APP_PORT}/up" "http://127.0.0.1:${APP_PORT}/up" 200
gate "http 127.0.0.1:${APP_PORT}/admin/login" "http://127.0.0.1:${APP_PORT}/admin/login" 200
gate "http 127.0.0.1:${APP_PORT}/ (SPA)" "http://127.0.0.1:${APP_PORT}/" 200
gate "https://${DOMAIN}/up" "https://${DOMAIN}/up" 200
gate "https://${DOMAIN}/ (SPA)" "https://${DOMAIN}/" 200
gate "https://goski.${DOMAIN}/" "https://goski.${DOMAIN}/" 200

body="$(curl -fsS --max-time 10 "http://127.0.0.1:${APP_PORT}/api/posts" 2>/dev/null || true)"
if echo "$body" | grep -q '"data"'; then
    echo "  ✓ /api/posts contém \"data\""
else
    echo "  ✗ /api/posts sem campo data"
fi

section "últimos logs do app"
if [ -f "$DEPLOY_PATH/docker-compose.yml" ]; then
    docker compose -f "$DEPLOY_PATH/docker-compose.yml" logs --tail=20 app 2>&1 | tail -20
else
    echo "(compose ainda não disponível)"
fi
