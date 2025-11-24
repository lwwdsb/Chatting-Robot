<template>
  <div class="page">
    <div class="chat-box">
      <!-- AI 回复历史 -->
      <h2 class="title">AI</h2>
      <div class="ai-message-box">
        <div
          v-for="(msg, index) in aiHistory"
          :key="index"
          class="ai-msg"
        >
          {{ msg }}
        </div>
      </div>

      <!-- 用户历史 -->
      <h2 class="title">你</h2>
      <div class="user-message-box">
        <div
          v-for="(msg, index) in userHistory"
          :key="index"
          class="user-msg"
        >
          {{ msg }}
        </div>
      </div>

      <!-- 输入框 -->
      <div class="input-row">
        <input v-model="input" placeholder="输入消息…" class="input" />
        <button @click="send" class="btn">发送</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";

const input = ref("");

// 历史记录
const aiHistory = ref([]);
const userHistory = ref([]);

function send() {
  if (!input.value.trim()) return;

  // 把用户问题追加到历史
  userHistory.value.push(input.value);

  const url = `http://127.0.0.1:8000/api/chat/stream?text=${encodeURIComponent(
    input.value
  )}`;

  input.value = ""; // 清空输入框

  let currentAIReply = "";
  aiHistory.value.push(""); // 先插入空项，后续填充
  const index = aiHistory.value.length - 1;

  const evtSource = new EventSource(url);

  evtSource.onmessage = (event) => {
    if (event.data === "[DONE]") {
      evtSource.close();
      return;
    }

    currentAIReply += event.data;
    aiHistory.value[index] = currentAIReply; // 动态更新当前项
  };

  evtSource.onerror = () => {
    aiHistory.value[index] = "连接错误，请稍后再试。";
    evtSource.close();
  };
}
</script>

<style scoped>
/* 整体布局 */
.page {
  background: #121212;
  height: 100vh;
  padding-top: 40px;
  display: flex;
  justify-content: center;
  color: #fff;
  font-family: "SF Pro Text", Arial;
}

/* 聊天框 */
.chat-box {
  width: 700px;
  background: #1f1f1f;
  padding: 30px;
  border-radius: 16px;
  box-shadow: 0 0 30px rgba(0, 0, 0, 0.5);
}

/* 标题 */
.title {
  margin-bottom: 10px;
  font-size: 18px;
  opacity: 0.8;
}

/* AI & 用户消息框通用 */
.ai-message-box,
.user-message-box {
  background: #2a2a2a;
  padding: 15px;
  border-radius: 12px;
  margin-bottom: 20px;
  max-height: 260px;
  overflow-y: auto;
}

/* 消息单元（自动换行） */
.ai-msg,
.user-msg {
  background: #3a3a3a;
  padding: 10px 14px;
  margin-bottom: 10px;
  border-radius: 10px;
  white-space: pre-wrap; /* 自动换行 */
  word-break: break-word;
  line-height: 1.5;
}

/* 用户颜色 */
.user-msg {
  background: #4a8af4;
}

/* 输入区域 */
.input-row {
  display: flex;
  margin-top: 20px;
}

.input {
  flex: 1;
  padding: 12px;
  border-radius: 10px;
  border: none;
  outline: none;
  background: #2b2b2b;
  color: #fff;
}

.btn {
  margin-left: 10px;
  padding: 12px 20px;
  background: #4a8af4;
  border: none;
  border-radius: 10px;
  color: white;
  cursor: pointer;
}

.btn:hover {
  background: #3a78dd;
}
</style>
