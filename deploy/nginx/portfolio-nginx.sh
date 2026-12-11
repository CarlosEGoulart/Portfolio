#!/usr/bin/env bash
# Auxiliar de provisionamento do Nginx — executado como root via
#   sudo -n /usr/local/bin/portfolio-nginx <ação> [args]
#
# Por que existe: o usuário `carlos` tem sudo com senha, então o
# provisionamento (que precisa escrever em /etc/nginx) roda por este
# binário com NOPASSWD restrito no /etc/sudoers.d/portfolio-nginx.
#
# Instalação (uma vez, manual — ver runbook):
#   sudo install -m 755 deploy/nginx/portfolio-nginx.sh /usr/local/bin/portfolio-nginx
#
# Ações: setup <conf> | rollback | test | reload
set -euo pipefail

DOMAIN="carlosgoulart.stream"
AVAILABLE="/etc/nginx/sites-available"
ENABLED="/etc/nginx/sites-enabled"
GOSKI_VHOST="${AVAILABLE}/${DOMAIN}"
PORTFOLIO_VHOST="${AVAILABLE}/portfolio"
PORTFOLIO_LINK="${ENABLED}/portfolio"
# Só aceitamos confs de origem deste diretório (o repositório clonado).
DEPLOY_ROOT="/var/www/html/Portfolio"

usage() {
    echo "uso: portfolio-nginx setup <arquivo.conf> | rollback | test | reload" >&2
    exit 2
}

[ "$(id -u)" = "0" ] || { echo "portfolio-nginx: precisa de root" >&2; exit 1; }

case "${1:-}" in
    setup)
        SRC="${2:-}"
        [ -n "$SRC" ] && [ -f "$SRC" ] || { echo "portfolio-nginx: conf de origem ausente: ${SRC:-<vazio>}" >&2; exit 1; }
        # Defesa em profundidade: só confs vêm do repositório clonado.
        case "$SRC" in
            "$DEPLOY_ROOT"/deploy/nginx/*.conf) ;;
            *) echo "portfolio-nginx: origem fora do repositório: $SRC" >&2; exit 1 ;;
        esac
        [ -f "$GOSKI_VHOST" ] || { echo "portfolio-nginx: vhost do GOSKI ausente: $GOSKI_VHOST" >&2; exit 1; }

        if [ ! -f "$PORTFOLIO_VHOST" ]; then
            # Backup antes de qualquer edição (usado pelo rollback)
            BAK="${GOSKI_VHOST}.bak.$(date +%Y%m%d%H%M%S)"
            cp -a "$GOSKI_VHOST" "$BAK"
            echo "portfolio-nginx: backup do vhost do GOSKI -> $BAK"

            # O GOSKI deixa de responder no apex; mantém goski.${DOMAIN}
            sed -i \
                -e "s/server_name ${DOMAIN};/server_name goski.${DOMAIN};/g" \
                -e "s/if (\$host = ${DOMAIN})/if (\$host = goski.${DOMAIN})/" \
                "$GOSKI_VHOST"
            echo "portfolio-nginx: GOSKI renomeado para goski.${DOMAIN}"
        fi

        install -m 644 "$SRC" "$PORTFOLIO_VHOST"
        echo "portfolio-nginx: vhost do Portfolio instalado -> $PORTFOLIO_VHOST"
        # O nginx só carrega sites-enabled/*: sem este symlink o vhost
        # fica instalado mas ignorado (a porta 8001 nunca escuta).
        ln -sfn "$PORTFOLIO_VHOST" "$PORTFOLIO_LINK"
        echo "portfolio-nginx: vhost ativado -> $PORTFOLIO_LINK"
        ;;

    rollback)
        rm -f "$PORTFOLIO_LINK"
        rm -f "$PORTFOLIO_VHOST"
        # Escolhe o backup pelo timestamp do NOME (YYYYMMDDHHMMSS), não
        # pelo mtime: `cp -a` preserva o mtime do arquivo original, então
        # todos os backups têm o mesmo mtime e `ls -t` pode devolver o
        # arquivo errado.
        LATEST=""
        for f in "${GOSKI_VHOST}".bak.*; do
            [ -e "$f" ] || continue
            LATEST="$f"
        done
        if [ -n "$LATEST" ]; then
            cp -a "$LATEST" "$GOSKI_VHOST"
            echo "portfolio-nginx: GOSKI restaurado de $LATEST"
        else
            echo "portfolio-nginx: nenhum backup encontrado para restaurar" >&2
        fi
        echo "portfolio-nginx: vhost do Portfolio removido"
        ;;

    test)
        nginx -t
        ;;

    reload)
        systemctl reload nginx
        ;;

    *)
        usage
        ;;
esac
