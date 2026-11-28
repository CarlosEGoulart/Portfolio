#!/bin/bash
# Script de deploy para VPS - carlosgoulart.stream
# Uso: ./deploy.sh

set -e

DOMAIN="carlosgoulart.stream"
APP_DIR="/var/www/${DOMAIN}"
BACKEND_PORT="8000"

echo "🚀 Iniciando deploy do portfolio em ${DOMAIN}..."

# 1. Atualizar código
echo "📥 Atualizando repositório..."
cd ${APP_DIR}
git pull origin main

# 2. Build do frontend
echo "🔨 Building frontend..."
cd ${APP_DIR}
npm install --production=false
npm run build

# 3. Backend Laravel
echo "⚙️ Configurando backend Laravel..."
cd ${APP_DIR}/backend
composer install --no-dev --optimize-autoloader

# Gerar APP_KEY se não existir
if ! grep -q "^APP_KEY=" .env || grep -q "^APP_KEY=$" .env; then
    php artisan key:generate --force
fi

# Rodar migrações
php artisan migrate --force

# Cache de config e rotas (produção)
php artisan config:cache
php artisan route:cache
php artisan view:cache

# 4. Configurar permissões
echo "🔐 Ajustando permissões..."
chown -R www-data:www-data ${APP_DIR}
chmod -R 755 ${APP_DIR}
chmod -R 777 ${APP_DIR}/backend/storage
chmod -R 777 ${APP_DIR}/backend/bootstrap/cache

# 5. Reiniciar serviços
echo "🔄 Reiniciando serviços..."
# Se o Laravel estiver rodando com artisan serve (desenvolvimento):
# pkill -f "artisan serve" || true
# nohup php artisan serve --host=127.0.0.1 --port=${BACKEND_PORT} &

# Se usando PHP-FPM + Nginx, apenas recarregar:
systemctl reload nginx
systemctl reload php8.2-fpm 2>/dev/null || systemctl reload php-fpm 2>/dev/null || true

echo "✅ Deploy concluído com sucesso!"
echo "🌐 Acesse: https://${DOMAIN}"
echo "📝 Admin: https://${DOMAIN}/admin"
