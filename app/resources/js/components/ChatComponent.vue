<template>
  <div class="chat-container">
    <ul ref="messageList" class="messages">
      <li
        v-for="msg in messages"
        :key="msg.id"
      >
        <strong>{{ msg.user.name }}:</strong> {{ msg.body }}
      </li>
      <li ref="bottomSentinel" class="sentinel"></li>
    </ul>

    <form @submit.prevent="sendMessage" class="input-form">
      <textarea
        v-model="newMessage"
        placeholder="メッセージを入力…"
        required
        class="form-control"
      ></textarea>
      <button type="submit" class="btn btn-dark">送信</button>
    </form>
  </div>
</template>

<script>
import axios from 'axios';

export default {
  data() {
    return {
      messages: [],
      newMessage: '',
    };
  },
  async mounted() {
    // 過去メッセージ取得
    const res = await axios.get('/api/chat/messages');
    this.messages = res.data;
    this.scrollToBottom();

    // Soketi(Pusher互換)購読
    window.Echo
      .channel('chat')
      .listen('.message', (e) => {
        this.messages.push(e);
        this.scrollToBottom();
      });
  },
  
  methods: {
    async sendMessage() {
      if (!this.newMessage.trim()) return;
      await axios.post('/api/chat/messages', { body: this.newMessage });
      // 自前で追加するとUX上スムーズ
      // this.messages.push({ id: ..., user: {...}, body: this.newMessage });
      this.newMessage = '';
      this.scrollToBottom();
    },
    scrollToBottom() {
      this.$nextTick(() => {
        const sentinel = this.$refs.bottomSentinel;
        console.log('sentinel:', sentinel);
        if (sentinel && sentinel.scrollIntoView) {
          sentinel.scrollIntoView({ behavior: 'smooth' });
        }
      });
    },
  },
};
</script>

<style scoped>
.chat-container {
  max-width: 600px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  height: 100vh;
}
.messages {
  flex: 1;
  overflow-y: auto;
  padding: 5px;
}
.sentinel {
  height: 0;
  margin: 0;
  padding: 0;
}
.messages li {
  padding: 4px 0;
  border-bottom: 1px solid #eee;
}
.input-form {
  display: flex;
  padding: 8px;
  border-top: 1px solid #ddd;
}
.input-form textarea {
  flex: 1;
  resize: none;
  padding: 8px;
  border: 1px solid #ccc;
  border-radius: 4px;
}
.input-form .btn {
  margin-left: 8px;
  padding: 8px 12px;
}
</style>
