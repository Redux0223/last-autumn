<template>
  <main class="story-mode">
    <BackgroundStage :src="activeBackground" />
    <section class="hud">
      <header class="hud__top">
        <RouterLink class="back-link" to="/">← 返回模式选择</RouterLink>
        <UiSegmentedControl
          class="mode-switch"
          v-model="currentMode"
          :options="modeOptions"
          label="Story mode switch"
        />
      </header>

      <UiWindow
        v-if="currentMode === 'PLAYER'"
        class="story-panel"
        eyebrow="模式一"
        title="玩家驱动线"
        subtitle="脚本在后台推进，由玩家输入补完细节。"
        padding="lg"
      >
        <template #header-actions>
          <span class="status-chip" :class="`status-chip--${playerStatusTone}`">
            {{ playerStatusText }}
          </span>
        </template>
        <div class="story-panel__content">
          <DialogueBox :messages="playerChatLog" />
          <footer class="story-panel__footer">
            <div class="button-row">
              <UiButton
                :disabled="playerAwaitingPrompt || !playerHasMore"
                @click="storyStore.advancePlayerStep()"
              >
                推进下一步
              </UiButton>
              <UiButton
                variant="ghost"
                :disabled="playerAwaitingPrompt || !playerHasMore"
                @click="advancePlayerQuickly"
              >
                快速推进
              </UiButton>
            </div>
            <transition name="input-pop">
              <InputBar
                v-if="playerAwaitingPrompt"
                :enabled="true"
                :prompt="playerPrompt?.prompt"
                :default-value="playerPrompt?.defaultInput"
                submit-label="写出回复"
                placeholder="在此输入要说的话"
                @submit="handlePlayerSubmit"
              />
            </transition>
          </footer>
        </div>
      </UiWindow>

      <UiWindow
        v-else
        class="story-panel"
        eyebrow="模式二"
        title="自动播放 & Rewrite"
        subtitle="自动推进剧情，并在 Rewrite 阶段允许插入改写。"
        padding="lg"
      >
        <template #header-actions>
          <span class="status-chip" :class="`status-chip--${autoStatusTone}`">
            {{ autoStatusText }}
          </span>
        </template>
        <div class="story-panel__content">
          <DialogueBox :messages="autoChatLog" />
          <footer class="story-panel__footer">
            <div class="tool-row">
              <AutoPlayControls
                :is-playing="autoPlaying"
                :interval="autoInterval"
                @toggle="toggleAuto"
                @update:interval="changeAutoInterval"
              />
              <UiButton size="sm" :disabled="autoInputOpen || !autoHasMore" @click="stepAutoOnce">
                推进一帧
              </UiButton>
              <UiButton size="sm" variant="ghost" type="button" @click="toggleAutoInput">
                {{ autoInputOpen ? '取消改写' : 'Rewrite 改写' }}
              </UiButton>
            </div>
            <transition name="input-pop">
              <InputBar
                v-if="autoInputOpen"
                :enabled="true"
                :show-cancel="true"
                submit-label="提交改写"
                cancel-label="取消"
                placeholder="写下你想要的 Rewrite 内容。"
                @submit="handleAutoSubmit"
                @cancel="toggleAutoInput"
              />
            </transition>
          </footer>
        </div>
      </UiWindow>
    </section>
  </main>
</template>

<script setup>
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'

import UiButton from '@/shared/ui/UiButton.vue'
import UiSegmentedControl from '@/shared/ui/UiSegmentedControl.vue'
import UiWindow from '@/shared/ui/UiWindow.vue'
import AutoPlayControls from './components/AutoPlayControls.vue'
import BackgroundStage from './components/BackgroundStage.vue'
import DialogueBox from './components/DialogueBox.vue'
import InputBar from './components/InputBar.vue'
import { useStoryStore } from './store/useStoryStore'

const storyStore = useStoryStore()
const currentMode = ref('PLAYER')
const autoInputOpen = ref(false)
const autoTimer = ref(null)

const modeOptions = [
  { value: 'PLAYER', label: '玩家驱动' },
  { value: 'AUTO', label: '自动 Rewrite' },
]

const playerChatLog = computed(() => storyStore.playerChatLog)
const playerAwaitingPrompt = computed(() => storyStore.playerAwaitingPrompt)
const playerPrompt = computed(() => storyStore.playerPromptMeta)
const playerHasMore = computed(() => storyStore.playerHasMore)

const autoChatLog = computed(() => storyStore.autoChatLog)
const autoPlaying = computed(() => storyStore.autoPlaying)
const autoInterval = computed(() => storyStore.autoInterval)
const autoHasMore = computed(() => storyStore.autoHasMore)

const activeBackground = computed(() =>
  currentMode.value === 'PLAYER' ? storyStore.playerBackground : storyStore.autoBackground,
)

const playerStatusTone = computed(() => (playerAwaitingPrompt.value ? 'waiting' : 'ready'))
const playerStatusText = computed(() =>
  playerAwaitingPrompt.value ? '等待玩家输入' : '可以继续推进',
)

const autoStatusTone = computed(() => {
  if (autoPlaying.value) return 'playing'
  if (autoInputOpen.value) return 'waiting'
  return autoHasMore.value ? 'paused' : 'finished'
})

const autoStatusText = computed(() => {
  if (autoPlaying.value) return '自动播放中'
  if (autoInputOpen.value) return '改写中'
  if (!autoHasMore.value) return '全部播放完毕'
  return '暂定'
})

const handlePlayerSubmit = (text) => {
  storyStore.submitPlayerInput(text)
}

const advancePlayerQuickly = () => {
  for (let i = 0; i < 3; i += 1) {
    if (playerAwaitingPrompt.value || !playerHasMore.value) break
    storyStore.advancePlayerStep()
  }
}

const startAutoTimer = () => {
  clearAutoTimer()
  autoTimer.value = setInterval(() => {
    storyStore.advanceAutoTick()
  }, autoInterval.value)
}

const clearAutoTimer = () => {
  if (autoTimer.value) {
    clearInterval(autoTimer.value)
    autoTimer.value = null
  }
}

const toggleAuto = () => {
  if (!autoHasMore.value && !autoPlaying.value) return
  storyStore.toggleAutoPlayback()
}

const changeAutoInterval = (value) => {
  storyStore.changeAutoInterval(value)
}

const stepAutoOnce = () => {
  storyStore.advanceAutoTick()
}

const toggleAutoInput = () => {
  const next = !autoInputOpen.value
  autoInputOpen.value = next
  if (next) {
    storyStore.setAutoPlaying(false)
    clearAutoTimer()
  } else if (autoPlaying.value) {
    storyStore.resumeAutoRewrite()
    startAutoTimer()
  }
}

const handleAutoSubmit = (text) => {
  storyStore.submitAutoInsert(text)
  autoInputOpen.value = false
}

watch(
  () => [autoPlaying.value, autoInterval.value, autoInputOpen.value],
  ([playing, , inputOpen], previous) => {
    const prevPlaying = previous ? previous[0] : false
    if (inputOpen) {
      clearAutoTimer()
      return
    }
    if (playing) {
      if (!prevPlaying) {
        storyStore.advanceAutoTick()
      }
      startAutoTimer()
    } else {
      clearAutoTimer()
    }
  },
  { immediate: true },
)

onBeforeUnmount(() => {
  clearAutoTimer()
})
</script>

<style scoped>
.story-mode {
  position: relative;
  min-height: 100vh;
  color: var(--color-text-strong);
}

.hud {
  position: relative;
  z-index: 2;
  max-width: 1100px;
  margin: 0 auto;
  padding: clamp(1.5rem, 4vw, 3rem) clamp(1rem, 4vw, 3rem) clamp(3rem, 5vw, 4rem);
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.hud__top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-3);
}

.back-link {
  text-decoration: none;
  color: var(--color-text-strong);
  letter-spacing: 0.1em;
  font-size: 0.9rem;
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
  border: 1px solid var(--color-border-subtle);
}

.back-link:hover {
  border-color: var(--color-border-strong);
}

.mode-switch {
  flex-shrink: 0;
}

.story-panel__content {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  min-height: 60vh;
}

.story-panel {
  width: 100%;
}

.story-panel__footer {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.button-row,
.tool-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.tool-row {
  align-items: center;
}

.status-chip {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 14px;
  border: 1px solid var(--color-border-strong);
  background: var(--color-bg-muted);
  border-radius: 2px;
  font-size: 0.8rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.status-chip--ready {
  border-color: var(--color-mode-story);
  background: rgba(142, 164, 190, 0.2);
}

.status-chip--waiting {
  border-color: var(--color-status-warning);
  background: rgba(196, 135, 55, 0.18);
}

.status-chip--playing {
  border-color: var(--color-status-info);
  background: rgba(83, 122, 163, 0.18);
}

.status-chip--paused {
  border-color: var(--color-border-subtle);
  background: rgba(255, 255, 255, 0.5);
}

.status-chip--finished {
  border-color: var(--color-status-success);
  background: rgba(79, 139, 113, 0.18);
}

.input-pop-enter-active,
.input-pop-leave-active {
  transition: opacity 0.24s ease, transform 0.24s ease;
}

.input-pop-enter-from,
.input-pop-leave-to {
  opacity: 0;
  transform: translateY(8px);
}

@media (prefers-reduced-motion: reduce) {
  .input-pop-enter-active,
  .input-pop-leave-active {
    transition: none;
  }
}

@media (max-width: 768px) {
  .hud {
    padding: 1.5rem 1rem 3rem;
  }

  .tool-row,
  .button-row {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>
