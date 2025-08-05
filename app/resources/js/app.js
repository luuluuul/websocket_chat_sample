import '../css/app.css'
import './bootstrap'              // axios, Echo, Pusher のセットアップ
import { createApp } from 'vue'   // Vue 3 のコア

// ① チャットコンポーネントをインポート
import ChatComponent from './components/ChatComponent.vue'

// ② ルートの <div id="app"> にマウント
const app = createApp({})

// ③ <chat-component> タグを ChatComponent に紐づける
app.component('chat-component', ChatComponent)

// ④ マウントして初期化スタート
app.mount('#app')
