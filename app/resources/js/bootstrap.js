import axios from 'axios'
import Echo from 'laravel-echo'
import Pusher from 'pusher-js'

// Cookie 認証を使う場合
axios.defaults.withCredentials = true
window.axios = axios

// 環境変数（VITE_ で始まるものを import.meta.env から取得）
const KEY      = import.meta.env.VITE_PUSHER_APP_KEY
const CLUSTER  = import.meta.env.VITE_PUSHER_APP_CLUSTER
const HOST     = window.location.hostname   // 'localhost'
const PORT     = import.meta.env.VITE_PUSHER_PORT || 6001

window.Pusher = Pusher
window.Echo = new Echo({
/*
  broadcaster: 'pusher',
  key:         KEY,
  cluster:    CLUSTER,
  wsHost:      HOST,
  wsPort:      PORT,
  wssHost:     HOST,
  wssPort:     PORT,
  forceTLS:    false,
  encrypted:   false,
  disableStats: true,
  enabledTransports: ['ws','wss'],
  path:        '/app',                
*/
    broadcaster: 'pusher',
    key:        import.meta.env.VITE_PUSHER_APP_KEY,
    cluster:    import.meta.env.VITE_PUSHER_APP_CLUSTER,
    // ここを window.location.hostname と protocol/port に合わせる
    wsHost:     window.location.hostname,
    wsPort:     window.location.protocol === 'https:' ? 443 : 80,
    wssPort:    window.location.protocol === 'https:' ? 443 : 80,
    forceTLS:   window.location.protocol === 'https:',
    encrypted:  window.location.protocol === 'https:',
    disableStats: true,
    enabledTransports: ['ws','wss'],
    path:       '/app',              // nginx の location /app/
    authEndpoint: '/broadcasting/auth',
})

// ソケット接続成功／失敗のログ
window.Echo.connector.pusher.connection.bind('connected', () => console.log('🔌 WebSocket connected'))
window.Echo.connector.pusher.connection.bind('error',    err => console.error('❌ WebSocket error', err))

// ’chat’ チャンネルに入ったらログ
const channel = window.Echo.channel('chat')
channel.subscribed(() => console.log('✅ Subscribed to chat channel'))
channel.error(err => console.error('❌ Chat channel error', err))

// イベント名を変えてみる（broadcastAs() で message なので、先頭ドットなしでも試す）
channel
  .listen('.message', e => console.log('📨 .message received', e))
  .listen('message',  e => console.log('📨 message received', e))
  .listen('ChatMessageSent', e => console.log('📨 ChatMessageSent received', e))