<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import UiButton from '@/shared/ui/UiButton.vue'
import UiPanel from '@/shared/ui/UiPanel.vue'
import { useMakerStore } from '../store/useMakerStore'

const maker = useMakerStore()

const input = ref('')
const chatContainer = ref(null)

const chatLog = computed(() => maker.chatLog)

const scrollToBottom = () => {
  nextTick(() => {
    if (chatContainer.value) {
      chatContainer.value.scrollTo({ top: chatContainer.value.scrollHeight, behavior: 'smooth' })
    }
  })
}

watch(chatLog, scrollToBottom, { deep: true })

const send = () => {
  maker.sendChat(input.value)
  input.value = ''
  scrollToBottom()
}

const onKeydown = (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
    send()
  }
}
</script>

<template>
  <UiPanel class="chat" padding="lg">
    <header class="chat__header">
      <h2>角色对话</h2>
      <UiButton size="sm" variant="ghost" type="button" @click="maker.resetChat">清空记录</UiButton>
    </header>
    <div ref="chatContainer" class="chat__log scroll-shadow">
      <div v-for="(message, index) in chatLog" :key="index" :class="['bubble', `bubble--${message.role.toLowerCase()}`]">
        <span class="bubble__role">{{ message.role === 'Player' ? '你' : (message.profile?.name || '载载') }}</span>
        <p>{{ message.text }}</p>
        <small v-if="message.meta?.persona" class="bubble__meta">Persona：{{ message.meta.persona }}</small>
      </div>
      <p v-if="!chatLog.length" class="placeholder">用设定撩一撩 Prototype，看 ta 会如何响应</p>
    </div>
    <form class="chat__composer" @submit.prevent="send">
      <textarea
        v-model="input"
        placeholder="输入你的提问，Ctrl/? + Enter 快速发送"
        @keydown="onKeydown"
      ></textarea>
      <UiButton type="submit">发送</UiButton>
    </form>
  </UiPanel>
</template>

<style scoped>
.chat {
  display: grid;
  grid-template-rows: auto 1fr auto;
  gap: var(--space-3);
  height: 100%;
}

.chat__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.chat__log {
  min-height: 260px;
  max-height: 380px;
  overflow-y: auto;
  padding-right: 6px;
  display: grid;
  gap: var(--space-2);
}

.bubble {
  display: grid;
  gap: 4px;
  padding: var(--space-2) var(--space-3);
  border-radius: 4px;
  border: 1px solid var(--color-border-subtle);
  background: var(--color-bg-elevated);
}

.bubble--player {
  justify-self: end;
  border-color: rgba(211, 160, 175, 0.6);
  background: rgba(211, 160, 175, 0.18);
}

.bubble--zaizai {
  justify-self: start;
  border-color: rgba(147, 178, 153, 0.6);
  background: rgba(147, 178, 153, 0.18);
}

.bubble__role {
  font-size: 0.75rem;
  letter-spacing: 0.4em;
  opacity: 0.7;
}

.bubble__meta {
  font-size: 0.75rem;
  opacity: 0.65;
}

.placeholder {
  margin: 0;
  color: var(--color-text-subtle);
  text-align: center;
}

.chat__composer {
  display: grid;
  gap: var(--space-2);
}

.chat__composer textarea {
  min-height: 80px;
  padding: var(--space-3);
  border-radius: 4px;
  border: 1px solid var(--color-border-subtle);
  background: var(--color-bg-elevated);
  color: var(--color-text-strong);
  resize: vertical;
}
</style>
