# app/Dockerfile
FROM php:8.2-fpm

# 1. OS パッケージ & PHP 拡張
RUN apt-get update \
 && apt-get install -y git zip unzip libpng-dev libonig-dev libxml2-dev \
 && docker-php-ext-install pdo_mysql mbstring exif pcntl bcmath gd

# 2. Composer
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /var/www/html

# 5. アプリケーション本体をコピー
COPY app/ ./

# 3. 依存インストール（composer.json が先にコピーされている想定）
COPY app/composer.json app/composer.lock ./
RUN composer install --optimize-autoloader --no-dev

# 4. Node.js & npm（Vue ビルド用）
RUN curl -fsSL https://deb.nodesource.com/setup_20.x | bash - \
 && apt-get install -y nodejs

# ── Frontend ビルド ──────────────────────────────────────────────
# ホストの node_modules と lock-file を削除して依存関係を再構築
RUN rm -rf node_modules package-lock.json \
 && npm install \
 && npm run build

# 7. パーミッション調整
RUN chown -R www-data:www-data storage bootstrap/cache

EXPOSE 9000
CMD ["php-fpm"]
