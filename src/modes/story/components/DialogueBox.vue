<template>
  <div class="dialogue" ref="listEl">
    <div
      v-for="(msg, index) in messages"
      :key="`${index}-${msg.text}`"
      class="row"
      :class="[`row--${(msg.role || 'npc').toLowerCase()}`, msg.highlight ? 'row--highlight' : '']"
    >
      <span class="bubble">
        <span v-if="msg.speaker" class="bubble__speaker">{{ msg.speaker }}</span>
        <span class="bubble__text">{{ msg.text }}</span>
      </span>
    </div>
  </div>
</template>

<script setup>
import { onMounted, onUpdated, ref, watch } from 'vue'

const props = defineProps({
  messages: {
    type: Array,
    default: () => [],
  },
})

const listEl = ref(null)

const scrollToBottom = () => {
  if (!listEl.value) return
  requestAnimationFrame(() => {
    listEl.value.scrollTo({ top: listEl.value.scrollHeight, behavior: 'smooth' })
  })
}

onMounted(scrollToBottom)
onUpdated(scrollToBottom)

watch(
  () => props.messages.length,
  () => scrollToBottom(),
)
</script>

<style scoped>
.dialogue {
  flex: 1;
  padding: var(--space-4);
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  max-height: calc(100vh - 220px);
  border: 1px solid var(--color-border-subtle);
  border-radius: 2px;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.92), rgba(242, 235, 223, 0.85));
}

.row {
  display: flex;
  width: 100%;
}

.row--mc,
.row--inner {
  justify-content: flex-end;
}

.row--npc,
.row--qin,
.row--murong,
.row--xiao {
  justify-content: flex-start;
}

.row--sys {
  justify-content: center;
}

.bubble {
  max-width: 75%;
  padding: var(--space-2) var(--space-3);
  border-radius: 4px;
  line-height: 1.5;
  font-size: 0.95rem;
  border: 1px solid var(--color-border-subtle);
  background: rgba(255, 255, 255, 0.85);
  color: var(--color-text-strong);
  box-shadow: inset 0 -1px 0 rgba(0, 0, 0, 0.04);
}

.row--mc .bubble {
  border-color: rgba(211, 160, 175, 0.7);
  background: rgba(211, 160, 175, 0.2);
}

.row--npc .bubble,
.row--qin .bubble,
.row--murong .bubble,
.row--xiao .bubble {
  border-color: rgba(142, 164, 190, 0.7);
  background: rgba(142, 164, 190, 0.15);
}

.row--inner .bubble {
  border-color: rgba(196, 135, 55, 0.4);
  background: rgba(196, 135, 55, 0.18);
  font-style: italic;
}

.row--sys .bubble {
  border-color: var(--color-border-subtle);
  background: rgba(255, 255, 255, 0.65);
  font-size: 0.8rem;
  letter-spacing: 0.08em;
}

.bubble__speaker {
  display: block;
  font-size: 0.75rem;
  letter-spacing: 0.5px;
  opacity: 0.8;
  margin-bottom: 4px;
  text-transform: uppercase;
}

.bubble__text {
  display: block;
}

.row--highlight .bubble {
  box-shadow: 0 0 0 2px rgba(255, 232, 124, 0.6);
  border-color: rgba(255, 232, 124, 0.8);
}
</style>
