#!/usr/bin/env bash
set -euo pipefail

cd /var/www/html

# O .env é bind-mountado do host; sem ele o app não pode subir.
if [ ! -f .env ]; then
    echo "ERRO: /var/www/html/.env não encontrado (bind-mount do backend/.env)." >&2
    exit 1
fi

# Estrutura do storage (bind mount do host pode chegar vazio na primeira execução).
# O SQLite também vive em storage/ para que o www-data consiga escrever
# (sessions do admin) — em database/ o diretório seria do usuário do host.
mkdir -p \
    storage/app/public \
    storage/framework/cache/data \
    storage/framework/sessions \
    storage/framework/testing \
    storage/framework/views \
    storage/logs \
    bootstrap/cache

chown -R www-data:www-data storage bootstrap/cache
chmod -R ug+rwX storage bootstrap/cache

# APP_KEY: gerada apenas se ainda não existir (bootstrap já costuma definir).
if ! grep -q '^APP_KEY=base64:' .env; then
    php artisan key:generate --force
fi

if [ ! -e public/storage ]; then
    php artisan storage:link
fi

php artisan migrate --force

# Permissões DEPOIS do migrate: o database.sqlite nasce root e precisa
# ser do www-data para as sessões/admin serem graváveis em runtime.
chown -R www-data:www-data storage bootstrap/cache
chmod -R ug+rwX storage bootstrap/cache

php artisan config:cache
php artisan view:cache

exec "$@"
