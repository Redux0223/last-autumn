<template>
  <main class="explorer-page">
    <UiWindow class="hero" padding="lg">
      <div class="hero__row">
        <RouterLink class="back" to="/">← 返回模式选择</RouterLink>
        <div class="hero__title">
          <p class="text-eyebrow">World Hopping</p>
          <h1>{{ currentWorld?.name || '世界探索' }}</h1>
          <p class="subtitle">{{ currentWorld?.theme }}</p>
        </div>
        <div class="ep-box">
          <span>探索点</span>
          <strong>{{ progressionEp }}</strong>
        </div>
      </div>
    </UiWindow>

    <section class="explorer-grid">
      <div class="column">
        <WorldSelector
          :worlds="worlds"
          :current-world-id="explorer.currentWorldId"
          @select="handleWorldSelect"
          @refresh-world="refreshCurrentWorld"
          @refresh-all="refreshAllWorlds"
        />
        <p v-if="explorer.refreshMessage" class="toast">{{ explorer.refreshMessage }}</p>
        <WorldScenario :world="currentWorld" />
      </div>
      <div class="column">
        <NpcGrid :npcs="npcs" @train="handleTrain" @open-chat="openChat" />
      </div>
    </section>

    <PrivateChat
      :npc="activeNpc"
      :open="Boolean(activeNpc)"
      :chat-log="activeChatLog"
      @close="closeChat"
      @send="sendPrivateChat"
    />
  </main>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import UiWindow from '@/shared/ui/UiWindow.vue'
import PrivateChat from './components/PrivateChat.vue'
import WorldSelector from './components/WorldSelector.vue'
import NpcGrid from './components/NpcGrid.vue'
import WorldScenario from './components/WorldScenario.vue'
import { useExplorerStore } from './store/useExplorerStore'
import { useExplorerScenarioStore } from './store/useExplorerScenarioStore'
import { useProgressionStore } from '../../shared/stores/useProgressionStore'

const explorer = useExplorerStore()
const scenario = useExplorerScenarioStore()
const progression = useProgressionStore()

const activeNpcId = ref(null)

const worlds = computed(() => explorer.worlds)
const currentWorld = computed(() => explorer.currentWorld)
const npcs = computed(() => explorer.currentNpcs)
const activeNpc = computed(() => explorer.currentNpcs.find((npc) => npc.id === activeNpcId.value) || null)
const activeChatLog = computed(() => (activeNpcId.value ? explorer.chatByNpc(activeNpcId.value) : []))
const progressionEp = computed(() => progression.totalEp)

const handleWorldSelect = (worldId) => {
  explorer.selectWorld(worldId)
}

const refreshCurrentWorld = () => {
  explorer.refreshCurrentWorld('npc')
  scenario.loadWorld(explorer.currentWorldId)
}

const refreshAllWorlds = () => {
  explorer.refreshCurrentWorld('world')
  scenario.loadWorld(explorer.currentWorldId)
}

const handleTrain = (npcId) => {
  explorer.trainNpc(npcId)
}

const openChat = (npcId) => {
  activeNpcId.value = npcId
}

const closeChat = () => {
  activeNpcId.value = null
}

const sendPrivateChat = (text) => {
  if (!activeNpc.value) return
  explorer.appendPrivateChat(activeNpc.value, text)
}

watch(
  () => explorer.currentWorldId,
  (id) => {
    if (id) {
      scenario.loadWorld(id)
    }
  },
  { immediate: true }
)
</script>

<style scoped>
.explorer-page {
  min-height: 100vh;
  padding: clamp(1.5rem, 4vw, 3.5rem) clamp(1rem, 4vw, 3rem) 4rem;
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.hero__row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--space-3);
}

.hero__title h1 {
  margin: 4px 0 0;
  font-family: var(--font-family-heading);
  font-size: clamp(1.8rem, 5vw, 2.8rem);
}

.subtitle {
  margin: 4px 0 0;
  color: var(--color-text-muted);
}

.back {
  text-decoration: none;
  color: var(--color-text-muted);
  letter-spacing: 0.16em;
}

.ep-box {
  padding: var(--space-2) var(--space-4);
  border: 1px solid var(--color-border-strong);
  border-radius: 4px;
  background: var(--color-bg-muted);
  text-align: right;
}

.ep-box span {
  display: block;
  font-size: 0.8rem;
  letter-spacing: 0.2em;
  color: var(--color-text-subtle);
}

.ep-box strong {
  font-size: 1.6rem;
}

.explorer-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: var(--space-4);
}

.column {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.toast {
  margin: 0;
  padding: var(--space-2) var(--space-3);
  border: 1px solid var(--color-status-warning);
  background: rgba(196, 135, 55, 0.12);
  color: var(--color-status-warning);
  border-radius: 4px;
  font-size: 0.85rem;
}
</style>
