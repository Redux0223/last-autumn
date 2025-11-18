<script setup>
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'
import UiPanel from '@/shared/ui/UiPanel.vue'
import { useExplorerScenarioStore } from '../store/useExplorerScenarioStore'

const props = defineProps({
  world: {
    type: Object,
    default: null,
  },
})

const scenario = useExplorerScenarioStore()

const chatLog = computed(() => scenario.chatLog)
const autoPlaying = computed(() => scenario.autoEnabled)
const awaitingInsert = computed(() => scenario.awaitingInsert)
const finished = computed(() => scenario.finished)
const intervalMs = computed(() => scenario.intervalMs)
const pendingPrompt = computed(() => scenario.pendingPrompt)
const hasScenario = computed(() => scenario.hasScenario)

const worldTitle = computed(() => props.world?.name || '未知世界')
const worldTheme = computed(() => props.world?.theme || '')

const statusLabel = computed(() => {
  if (awaitingInsert.value) return '等待你的插话'
  if (autoPlaying.value) return '自动播放中'
  if (finished.value) return '已播放完毕'
  return '已暂停'
})

const statusHint = computed(() => {
  if (awaitingInsert.value) return pendingPrompt.value || '抛出一句话，看看谁先动心'
  if (autoPlaying.value) return '剧情按预设节奏推进'
  if (finished.value) return '可以回放或换个世界继续探索'
  return '手动推进或开启自动播放'
})

const statusClass = computed(() => {
  if (awaitingInsert.value) return 'is-awaiting'
  if (autoPlaying.value) return 'is-playing'
  if (finished.value) return 'is-finished'
  return 'is-paused'
})

const intervalLabel = computed(() => `${Math.round(intervalMs.value / 1000)}s/幕`)

const insertOpen = ref(false)
const insertText = ref('')
const logRef = ref(null)
let timer = null

const scrollToBottom = () => {
  nextTick(() => {
    if (logRef.value) {
      logRef.value.scrollTop = logRef.value.scrollHeight
    }
  })
}

const stopTimer = () => {
  if (timer) {
    clearInterval(timer)
    timer = null
  }
}

const startTimer = () => {
  stopTimer()
  if (!scenario.hasScenario || awaitingInsert.value || finished.value) return
  timer = setInterval(() => {
    if (awaitingInsert.value || finished.value) {
      scenario.setAutoEnabled(false)
      stopTimer()
      return
    }
    scenario.advance(1)
  }, intervalMs.value)
}

const toggleAuto = () => {
  scenario.toggleAuto()
}

const advanceOnce = () => {
  scenario.advance(1)
}

const toggleInsert = () => {
  const next = !insertOpen.value
  insertOpen.value = next
  if (next && scenario.autoEnabled) {
    scenario.setAutoEnabled(false)
  }
  if (!next) {
    insertText.value = ''
  }
}

const submitInsert = () => {
  const text = insertText.value
  scenario.submitInsert(text)
  insertText.value = ''
  insertOpen.value = false
}

const updateInterval = (event) => {
  const value = Number(event?.target?.value)
  if (!Number.isNaN(value)) {
    scenario.setIntervalMs(value)
  }
}

watch(
  () => chatLog.value.length,
  () => {
    scrollToBottom()
  }
)

watch(
  () => scenario.autoEnabled,
  (enabled, previous) => {
    if (enabled) {
      if (!previous) {
        scenario.advance(1)
      }
      startTimer()
    } else {
      stopTimer()
    }
  }
)

watch(
  () => intervalMs.value,
  () => {
    if (scenario.autoEnabled) {
      startTimer()
    }
  }
)

watch(
  () => [awaitingInsert.value, finished.value],
  ([waiting, done]) => {
    if ((waiting || done) && scenario.autoEnabled) {
      scenario.setAutoEnabled(false)
    }
  }
)

watch(
  () => awaitingInsert.value,
  (waiting) => {
    if (!waiting && insertOpen.value) {
      insertOpen.value = false
      insertText.value = ''
    }
  }
)

watch(
  () => props.world?.id,
  () => {
    insertOpen.value = false
    insertText.value = ''
    stopTimer()
  }
)

onBeforeUnmount(() => {
  stopTimer()
})
</script>

<template>
  <UiPanel v-if="hasScenario" class="world-scenario" padding="lg">
    <header class="scenario-header">
      <div>
        <h2>{{ worldTitle }} · 剧情探索</h2>
        <p v-if="worldTheme" class="scenario-theme">{{ worldTheme }}</p>
      </div>
      <div class="scenario-status" :class="statusClass">
        <span class="scenario-status__label">{{ statusLabel }}</span>
        <span class="scenario-status__hint">{{ statusHint }}</span>
      </div>
    </header>

    <div ref="logRef" class="scenario-log scroll-shadow">
      <div v-for="message in chatLog" :key="message.id" :class="['bubble', `bubble--${message.role}`]">
        <header>
          <span class="bubble__speaker">{{ message.speaker }}</span>
          <span v-if="message.highlight" class="bubble__tag">剧情节点</span>
        </header>
        <p>{{ message.text }}</p>
      </div>
      <p v-if="!chatLog.length" class="log-empty">点击自动播放或手动推进，体验该世界的入场剧情。</p>
    </div>

    <footer class="scenario-controls">
      <div class="button-group">
        <button type="button" @click="toggleAuto">
          {{ autoPlaying ? '暂停自动播放' : '自动播放' }}
        </button>
        <button type="button" @click="advanceOnce" :disabled="autoPlaying || awaitingInsert || finished">
          推进一幕
        </button>
        <button
          type="button"
          class="secondary"
          :class="{ active: insertOpen }"
          @click="toggleInsert"
          :disabled="finished"
        >
          我要插话了
        </button>
      </div>
      <div class="interval-controller">
        <label for="scenario-interval">默认节奏</label>
        <input
          id="scenario-interval"
          type="range"
          min="3000"
          max="8000"
          step="1000"
          :value="intervalMs"
          @input="updateInterval"
        />
        <span class="interval-value">{{ intervalLabel }}</span>
      </div>
    </footer>

    <transition name="insert-panel">
      <form v-if="insertOpen" class="insert-panel" @submit.prevent="submitInsert">
        <textarea
          v-model="insertText"
          rows="3"
          :placeholder="pendingPrompt || '随时打断剧情，让他们围着你转。'"
        ></textarea>
        <div class="insert-actions">
          <button type="button" class="ghost" @click="toggleInsert">收起</button>
          <button type="submit" :disabled="!insertText.trim()">发送</button>
        </div>
      </form>
    </transition>
  </UiPanel>
  <UiPanel v-else class="world-scenario scenario-empty" padding="lg">
    <h2>{{ worldTitle }} · 剧情探索</h2>
    <p>该世界暂未配置剧情脚本，请刷新或选择其他世界。</p>
  </UiPanel>
</template>

<style scoped>
.world-scenario {
  display: grid;
  gap: var(--space-3);
}

.world-scenario.scenario-empty {
  min-height: 320px;
  text-align: center;
}

.scenario-header {
  display: flex;
  justify-content: space-between;
  gap: var(--space-3);
  align-items: flex-start;
  flex-wrap: wrap;
}

.scenario-theme {
  margin: 4px 0 0;
  color: var(--color-text-muted);
}

.scenario-status {
  min-width: 220px;
  padding: var(--space-2) var(--space-3);
  border-radius: 4px;
  border: 1px solid var(--color-border-subtle);
  background: var(--color-bg-muted);
  display: grid;
  gap: 6px;
}

.scenario-status__label {
  font-weight: 600;
  letter-spacing: 0.2em;
  font-size: 0.75rem;
  text-transform: uppercase;
  color: var(--color-text-muted);
}

.scenario-status__hint {
  font-size: 0.9rem;
  color: var(--color-text-strong);
}

.scenario-status.is-awaiting {
  border-color: var(--color-status-warning);
  background: rgba(196, 135, 55, 0.1);
}

.scenario-status.is-playing {
  border-color: var(--color-status-info);
  background: rgba(83, 122, 163, 0.1);
}

.scenario-status.is-finished {
  border-color: var(--color-status-success);
  background: rgba(79, 139, 113, 0.1);
}

.scenario-log {
  min-height: 240px;
  max-height: 420px;
  overflow-y: auto;
  display: grid;
  gap: var(--space-2);
  padding: var(--space-3);
  border-radius: 4px;
  border: 1px solid var(--color-border-subtle);
  background: var(--color-bg-elevated);
}

.bubble {
  padding: var(--space-2) var(--space-3);
  border-radius: 4px;
  border: 1px solid var(--color-border-subtle);
  background: var(--color-bg-elevated);
  display: grid;
  gap: 6px;
}

.bubble header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-2);
}

.bubble__speaker {
  letter-spacing: 0.2em;
  font-size: 0.75rem;
  color: var(--color-text-muted);
}

.bubble__tag {
  font-size: 0.75rem;
  padding: 2px var(--space-2);
  border-radius: 2px;
  background: rgba(196, 135, 55, 0.12);
  color: var(--color-status-warning);
}

.bubble--npc {
  border-color: rgba(147, 178, 153, 0.5);
  background: rgba(147, 178, 153, 0.15);
}

.bubble--inner {
  border-color: rgba(211, 160, 175, 0.5);
  background: rgba(211, 160, 175, 0.15);
  font-style: italic;
}

.bubble--player {
  border-color: rgba(142, 164, 190, 0.5);
  background: rgba(142, 164, 190, 0.15);
}

.bubble--system,
.bubble--narration {
  border-style: dashed;
  color: var(--color-text-muted);
}

.log-empty {
  margin: 0;
  padding: var(--space-2);
  border-radius: 4px;
  text-align: center;
  color: var(--color-text-muted);
  border: 1px dashed var(--color-border-subtle);
}

.scenario-controls {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  align-items: center;
  justify-content: space-between;
}

.button-group {
  display: flex;
  gap: var(--space-2);
  flex-wrap: wrap;
}

.button-group button {
  padding: var(--space-2) var(--space-3);
  border-radius: 2px;
  border: 1px solid var(--color-border-subtle);
  background: var(--color-bg-muted);
  color: var(--color-text-strong);
  font-weight: 600;
  cursor: pointer;
}

.button-group button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.button-group .secondary {
  background: rgba(211, 160, 175, 0.2);
  border-color: rgba(211, 160, 175, 0.4);
}

.interval-controller {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  font-size: 0.9rem;
}

.interval-controller label {
  color: var(--color-text-muted);
}

.interval-controller input[type='range'] {
  accent-color: var(--color-mode-explorer);
}

.interval-value {
  min-width: 60px;
  text-align: right;
  color: var(--color-text-strong);
  font-weight: 600;
}

.insert-panel {
  display: grid;
  gap: var(--space-2);
  padding: var(--space-3);
  border-radius: 4px;
  background: var(--color-bg-panel);
  border: 1px dashed var(--color-border-subtle);
}

.insert-panel textarea {
  resize: vertical;
  min-height: 80px;
  padding: var(--space-2);
  border-radius: 4px;
  border: 1px solid var(--color-border-subtle);
  background: var(--color-bg-elevated);
  color: var(--color-text-strong);
}

.insert-actions {
  display: flex;
  justify-content: flex-end;
  gap: var(--space-2);
}

.insert-actions button {
  padding: var(--space-2) var(--space-3);
  border-radius: 2px;
  border: 1px solid var(--color-border-subtle);
  background: var(--color-bg-muted);
  font-weight: 600;
  cursor: pointer;
}

.insert-actions .ghost {
  background: transparent;
  border-color: var(--color-border-strong);
  color: var(--color-text-muted);
}

.scenario-empty h2 {
  margin: 0 0 var(--space-2);
  font-family: var(--font-family-heading);
}

.scenario-empty p {
  margin: 0;
  color: var(--color-text-muted);
}

.insert-panel-enter-active,
.insert-panel-leave-active {
  transition: transform 0.2s ease, opacity 0.2s ease;
}

.insert-panel-enter-from,
.insert-panel-leave-to {
  transform: translateY(12px);
  opacity: 0;
}

@media (max-width: 900px) {
  .scenario-header {
    flex-direction: column;
    align-items: flex-start;
  }

  .scenario-controls {
    flex-direction: column;
    align-items: stretch;
  }

  .button-group {
    width: 100%;
  }
}
</style>
