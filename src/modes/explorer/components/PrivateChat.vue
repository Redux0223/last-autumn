<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import UiButton from '@/shared/ui/UiButton.vue'
import UiPanel from '@/shared/ui/UiPanel.vue'

const props = defineProps({
  npc: {
    type: Object,
    default: null,
  },
  open: {
    type: Boolean,
    default: false,
  },
  chatLog: {
    type: Array,
    default: () => [],
  },
})

const emit = defineEmits(['close', 'send'])

const message = ref('')
const logRef = ref(null)

const npcName = computed(() => props.npc?.name || '')
const backgroundPrompt = computed(() => props.npc?.backgroundPrompt || '暂无背景提示')

const send = () => {
  emit('send', message.value)
  message.value = ''
  scrollToBottom()
}

const scrollToBottom = () => {
  nextTick(() => {
    if (logRef.value) {
      logRef.value.scrollTop = logRef.value.scrollHeight
    }
  })
}

watch(
  () => props.chatLog.length,
  () => scrollToBottom()
)

watch(
  () => props.open,
  (open) => {
    if (open) {
      scrollToBottom()
    }
  }
)
</script>

<template>
  <Teleport to="body">
    <div v-if="open" class="backdrop" @click.self="emit('close')">
      <UiPanel class="panel" padding="lg">
        <header>
          <div>
            <h2>{{ npcName }}</h2>
            <p>{{ backgroundPrompt }}</p>
          </div>
          <UiButton size="sm" variant="ghost" type="button" @click="emit('close')">关闭</UiButton>
        </header>
        <div ref="logRef" class="log">
          <div v-for="(entry, index) in chatLog" :key="index" :class="['bubble', `bubble--${entry.role.toLowerCase()}`]">
            <span class="bubble__role">{{ entry.role === 'Player' ? '你' : npcName }}</span>
            <p>{{ entry.text }}</p>
          </div>
          <p v-if="!chatLog.length" class="placeholder">与 {{ npcName }} 打声招呼吧。</p>
        </div>
        <form class="composer" @submit.prevent="send">
          <textarea v-model="message" placeholder="输入聊天内容"></textarea>
          <UiButton type="submit">发送</UiButton>
        </form>
      </UiPanel>
    </div>
  </Teleport>
</template>

<style scoped>
.backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.35);
  display: grid;
  place-items: center;
  z-index: 99;
  padding: 24px;
}

.panel {
  width: min(560px, 100%);
  max-height: min(640px, 90vh);
  display: grid;
  grid-template-rows: auto 1fr auto;
  gap: var(--space-3);
}

header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: var(--space-2);
}

header h2 {
  margin: 0 0 8px;
}

header p {
  margin: 0;
  color: var(--color-text-muted);
  font-size: 0.9rem;
}

.log {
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
}

.bubble--player {
  justify-self: end;
  background: rgba(211, 160, 175, 0.18);
  border-color: rgba(211, 160, 175, 0.5);
}

.bubble--npc {
  justify-self: start;
  background: rgba(147, 178, 153, 0.18);
  border-color: rgba(147, 178, 153, 0.5);
}

.bubble__role {
  font-size: 0.75rem;
  letter-spacing: 0.2em;
  opacity: 0.7;
}

.placeholder {
  margin: 0;
  color: var(--color-text-subtle);
  text-align: center;
}

.composer {
  display: grid;
  gap: var(--space-2);
}

.composer textarea {
  min-height: 80px;
  padding: var(--space-3);
  border-radius: 4px;
  border: 1px solid var(--color-border-subtle);
  background: var(--color-bg-elevated);
  color: var(--color-text-strong);
}
</style>
