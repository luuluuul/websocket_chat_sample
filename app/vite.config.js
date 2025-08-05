import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import vuePlugin from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    plugins: [
        laravel({
            input: ['resources/css/app.css', 'resources/js/app.js'],
            refresh: true,
        }),
        tailwindcss(),
        vuePlugin(),
    ],
    server: {
        host: '0.0.0.0',        // 外部アクセスはこのまま
        port: 5173,
        strictPort: true,
        cors: {
            // ページオリジンを許可
            origin: 'http://localhost',
            // 必要に応じて cookie 認証も受け入れる
            credentials: true,
        },
        origin: 'http://localhost:5173',   // ← これでブラウザ向け URL を localhost に固定
        hmr: {
          protocol: 'ws',
          host: 'localhost',   // ホットリロードの WS 接続先も localhost
        },
      },
    resolve: {
        alias: {
            // ここで vue をコンパイラ付きビルドにマッピング
            'vue': 'vue/dist/vue.esm-bundler.js',
            // すでに '@' アリがあれば併記
            '@': '/resources/js',
          },
    },
});
