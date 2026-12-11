# syntax=docker/dockerfile:1
FROM php:8.4-fpm-alpine

# Dependências de build das extensões PHP exigidas pelo Laravel
# (bash + libzip são de runtime e ficam fora do grupo virtual)
RUN apk add --no-cache bash libzip \
    && apk add --no-cache --virtual .build-deps \
        $PHPIZE_DEPS \
        curl-dev \
        libzip-dev \
        oniguruma-dev \
        sqlite-dev \
    && docker-php-ext-install -j"$(nproc)" \
        bcmath \
        curl \
        mbstring \
        opcache \
        pdo_sqlite \
        zip \
    && apk del .build-deps \
    && rm -rf /tmp/*

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /var/www/html

# Camada de cache: dependências mudam menos que o código
COPY backend/composer.json backend/composer.lock ./
RUN composer install \
        --no-dev \
        --no-scripts \
        --no-autoloader \
        --prefer-dist \
        --no-interaction \
    && rm -rf /root/.composer/cache

COPY backend/ .
RUN composer dump-autoload --optimize --no-dev --no-interaction

COPY docker/php/php.ini /usr/local/etc/php/conf.d/zz-app.ini
COPY docker/entrypoint.sh /usr/local/bin/entrypoint
RUN chmod +x /usr/local/bin/entrypoint

EXPOSE 9000

ENTRYPOINT ["entrypoint"]
CMD ["php-fpm"]
