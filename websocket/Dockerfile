# websocket/Dockerfile
FROM php:8.2-fpm

RUN apt-get update \
 && apt-get install -y libpng-dev libonig-dev libxml2-dev \
 && docker-php-ext-install pdo_mysql mbstring bcmath gd

COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /var/www/websocket

# beyondcode/laravel-websockets を導入した Laravel プロジェクトを websocket/ に置いておく
COPY websocket/ ./

RUN composer install --optimize-autoloader --no-dev

EXPOSE 6001
CMD ["php", "artisan", "websockets:serve", "--host=0.0.0.0", "--port=6001"]
