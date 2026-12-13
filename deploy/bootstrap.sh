#!/usr/bin/env bash
# Provisionamento inicial (idempotente) do Portfolio na VPS.
# Executado pelo workflow bootstrap.yml via forced command da chave
# portfolio-ci (modo "bootstrap" do /usr/local/bin/portfolio-deploy).
#
# Env obrigatória: ADMIN_EMAIL, ADMIN_PASSWORD
# Env opcional:    DEPLOY_PATH, DOMAIN, APP_PORT
set -euo pipefail

DEPLOY_PATH="${DEPLOY_PATH:-/var/www/html/Portfolio}"
DOMAIN="${DOMAIN:-carlosgoulart.stream}"
APP_PORT="${APP_PORT:-8001}"
REPO="https://github.com/CarlosEGoulart/Portfolio.git"
GOSKI_VHOST="/etc/nginx/sites-available/${DOMAIN}"

log()  { echo "==> $*"; }
die()  { echo "ERRO: $*" >&2; exit 1; }

# --------------------------------------------------------------- validações
[ -n "${ADMIN_EMAIL:-}" ]    || die "ADMIN_EMAIL vazia"
[ -n "${ADMIN_PASSWORD:-}" ] || die "ADMIN_PASSWORD vazia"
[ "${#ADMIN_PASSWORD}" -ge 8 ] || die "ADMIN_PASSWORD muito curta (mínimo 8)"

# ------------------------------------------------------------------ docker
log "Verificando Docker"
command -v docker >/dev/null 2>&1 || die "Docker não instalado na VPS"
docker compose version >/dev/null 2>&1 || die "Docker Compose v2 ausente"
docker info >/dev/null 2>&1 || die "Docker daemon inacessível para este usuário"

# ------------------------------------------------------------------- código
log "Clonando/atualizando repositório em ${DEPLOY_PATH}"
if [ ! -d "$DEPLOY_PATH/.git" ]; then
    mkdir -p "$(dirname "$DEPLOY_PATH")"
    git clone "$REPO" "$DEPLOY_PATH"
else
    cd "$DEPLOY_PATH"
    if [ -n "$(git status --porcelain)" ]; then
        git status --short
        die "working tree sujo em $DEPLOY_PATH"
    fi
    git pull --ff-only origin main
fi
cd "$DEPLOY_PATH"

# ------------------------------------------------------------- arquivo .env
log "Configurando backend/.env"
ENV_FILE="backend/.env"
umask 077

# Preserva a chave existente entre execuções
EXISTING_KEY=""
if [ -f "$ENV_FILE" ]; then
    EXISTING_KEY="$(grep '^APP_KEY=' "$ENV_FILE" || true)"
fi
if [ -z "$EXISTING_KEY" ]; then
    EXISTING_KEY="APP_KEY=base64:$(openssl rand -base64 32 | tr -d '\n')"
fi

# Preserva a configuração de e-mail já ajustada na VPS (as credenciais
# SMTP não ficam no repositório). Sem isso, cada bootstrap sobrescreveria
# o .env e apagaria as credenciais.
EXISTING_MAIL=""
if [ -f "$ENV_FILE" ]; then
    EXISTING_MAIL="$(grep -E '^(MAIL_MAILER|MAIL_SCHEME|MAIL_HOST|MAIL_PORT|MAIL_USERNAME|MAIL_PASSWORD|MAIL_FROM_ADDRESS|MAIL_FROM_NAME|MAIL_TO_ADDRESS)=' "$ENV_FILE" || true)"
fi
if [ -z "$EXISTING_MAIL" ]; then
    # "failover" = tenta o SMTP e, se falhar, grava no log. O formulário
    # nunca quebra e a mensagem não se perde enquanto o SMTP não está
    # configurado.
    EXISTING_MAIL="$(cat <<'MAIL'
MAIL_MAILER=failover
MAIL_SCHEME=null
MAIL_HOST=127.0.0.1
MAIL_PORT=2525
MAIL_USERNAME=null
MAIL_PASSWORD=null
MAIL_FROM_ADDRESS="goulart193@gmail.com"
MAIL_FROM_NAME="Carlos Goulart"
MAIL_TO_ADDRESS="goulart193@gmail.com"
MAIL
)"
fi

cat > "$ENV_FILE" <<EOF
APP_NAME="Portfolio"
APP_ENV=production
${EXISTING_KEY}
APP_DEBUG=false
APP_URL=https://${DOMAIN}

APP_LOCALE=en
APP_FALLBACK_LOCALE=en

LOG_CHANNEL=stack
LOG_LEVEL=error

DB_CONNECTION=sqlite
DB_DATABASE=/var/www/html/storage/database.sqlite

SESSION_DRIVER=database
SESSION_LIFETIME=120
SESSION_ENCRYPT=false
SESSION_PATH=/
SESSION_DOMAIN=null

BROADCAST_CONNECTION=log
FILESYSTEM_DISK=local
QUEUE_CONNECTION=database
CACHE_STORE=database

${EXISTING_MAIL}

VITE_APP_NAME="Portfolio"
FRONTEND_URL=https://${DOMAIN}

ADMIN_EMAIL=${ADMIN_EMAIL}
ADMIN_PASSWORD=${ADMIN_PASSWORD}
EOF
chmod 600 "$ENV_FILE"

# ---------------------------------------------------------------- frontend
# dist/ é gitignored: o SPA precisa ser buildado na VPS (container Node).
log "Build do frontend (dist/)"
bash deploy/build-frontend.sh

# ------------------------------------------------------------------ stack
log "docker compose build"
docker compose build app

log "docker compose up"
docker compose up -d --force-recreate app

log "Aguardando PHP-FPM"
for _ in $(seq 1 30); do
    if docker compose exec -T app pgrep -x php-fpm >/dev/null 2>&1; then
        break
    fi
    sleep 2
done
docker compose exec -T app pgrep -x php-fpm >/dev/null 2>&1 \
    || { docker compose logs --tail=50 app; die "PHP-FPM não subiu"; }

log "Sanidade do Laravel"
docker compose exec -T app php artisan migrate:status >/dev/null \
    || die "migrate:status falhou"

# ----------------------------------------------------- vhost do Nginx host
# As escritas em /etc/nginx são feitas pelo auxiliar root
# /usr/local/bin/portfolio-nginx (NOPASSWD restrito no sudoers).
NGINX_HELPER="/usr/local/bin/portfolio-nginx"
[ -x "$NGINX_HELPER" ] \
    || die "auxiliar ausente: $NGINX_HELPER (sudo install -m 755 deploy/nginx/portfolio-nginx.sh $NGINX_HELPER)"

log "Configurando Nginx do host"
[ -f "$GOSKI_VHOST" ] || die "vhost do GOSKI não encontrado: $GOSKI_VHOST"

rollback_vhost() {
    echo "!! Rollback do Nginx..." >&2
    sudo -n "$NGINX_HELPER" rollback || true
    sudo -n nginx -t && sudo -n systemctl reload nginx || true
}

if ! sudo -n "$NGINX_HELPER" setup "$DEPLOY_PATH/deploy/nginx/portfolio.conf"; then
    rollback_vhost
    die "instalação do vhost falhou"
fi

if ! sudo -n nginx -t; then
    rollback_vhost
    die "nginx -t falhou com a nova configuração"
fi
sudo -n systemctl reload nginx
log "Nginx recarregado"

# ------------------------------------------------------------------- gates
log "Gates locais (127.0.0.1:${APP_PORT})"
gate() { # gate <url> <esperado> <descrição>
    local code
    code="$(curl -s -o /dev/null -w '%{http_code}' --max-time 10 "$1")"
    if [ "$code" != "$2" ]; then
        echo "GATE FALHOU: $3 -> $code (esperado $2)" >&2
        return 1
    fi
    echo "  ✓ $3 -> $code"
}

GATES_OK=1
gate "http://127.0.0.1:${APP_PORT}/up" 200 "health /up"          || GATES_OK=0
gate "http://127.0.0.1:${APP_PORT}/admin/login" 200 "admin login" || GATES_OK=0
body="$(curl -fsS --max-time 10 "http://127.0.0.1:${APP_PORT}/api/posts" || true)"
echo "$body" | grep -q '"data"' && echo "  ✓ api posts" || { echo "GATE FALHOU: api posts" >&2; GATES_OK=0; }
html="$(curl -fsS --max-time 10 "http://127.0.0.1:${APP_PORT}/" || true)"
bundle="$(echo "$html" | grep -oE 'assets/index-[A-Za-z0-9_-]+\.js' | head -1 || true)"
if [ -n "$bundle" ] && [ -f "dist/$bundle" ]; then
    echo "  ✓ SPA bundle $bundle"
else
    echo "GATE FALHOU: bundle SPA ausente ou stale (${bundle:-nenhum})" >&2
    GATES_OK=0
fi

log "Gates externos"
gate "https://${DOMAIN}/up" 200 "https ${DOMAIN}/up"              || GATES_OK=0
gate "https://goski.${DOMAIN}/" 200 "GOSKI em goski.${DOMAIN}"    || GATES_OK=0

if [ "$GATES_OK" != "1" ]; then
    rollback_vhost
    die "gates falharam — vhost revertido, GOSKI permanece no apex"
fi

docker image prune -f >/dev/null || true

log "Bootstrap concluído com sucesso"
echo "    https://${DOMAIN} -> Portfolio"
echo "    https://goski.${DOMAIN} -> GOSKI"
