<template>
  <main class="gacha-mode">
    <UiWindow class="hero" padding="md">
      <div class="hero__row">
        <RouterLink class="back" to="/">← 返回模式选单</RouterLink>
        <div class="tabs">
          <button type="button" :class="{ active: currentTab === 'affinity' }" @click="switchTab('affinity')">
            缘分祈愿
          </button>
          <button type="button" :class="{ active: currentTab === 'memory' }" @click="switchTab('memory')">
            记忆档案
          </button>
        </div>
      </div>
      <p class="hero__hint">像素 HUD 将抽卡与档案系统统一在同一面板中。</p>
    </UiWindow>

    <UiPanel
      v-if="currentTab === 'affinity'"
      as="section"
      class="affinity-panel"
      padding="lg"
      tone="tinted"
    >
      <div class="affinity-focus">
        <figure class="portrait" v-if="focusCharacter">
          <img :src="focusCharacter.portrait" :alt="focusCharacter.name" />
        </figure>
        <div class="focus-copy">
          <p class="text-eyebrow">当前祈愿</p>
          <h1>{{ focusCharacter?.nameZh || focusCharacter?.name || '未知目标' }}</h1>
          <p class="subtitle">{{ focusCharacter?.summaryZh || focusCharacter?.summary }}</p>
          <div class="progress">
            <span>等级 {{ affinity.level }}</span>
            <div class="bar">
              <div class="fill" :style="{ width: `${affinityProgress}%` }"></div>
            </div>
            <span>{{ affinityProgress }}%</span>
          </div>
          <div class="wallet-badge">
            祈愿券：<strong>{{ wallet.premium }}</strong>
          </div>
        </div>
      </div>

      <div class="affinity-draw">
        <header>
          <h2>概率与保底</h2>
          <p>软保底 {{ pityRules.softStart }} 抽 · 硬保底 {{ pityRules.hardSSR }} 抽 SSR</p>
        </header>
        <div class="rate-grid">
          <UiCard class="rate-card" padding="md">
            <span>SSR 当前概率</span>
            <strong>{{ formatPercent(affinityRates.SSR) }}</strong>
          </UiCard>
          <UiCard class="rate-card" padding="md">
            <span>SR 概率</span>
            <strong>{{ formatPercent(affinityRates.SR) }}</strong>
          </UiCard>
          <UiCard class="rate-card" padding="md">
            <span>R 概率</span>
            <strong>{{ formatPercent(affinityRates.R) }}</strong>
          </UiCard>
          <UiCard class="rate-card" padding="md">
            <span>当前保底</span>
            <strong>{{ affinity.pity }}</strong>
          </UiCard>
        </div>
        <div class="controls">
          <UiButton variant="ghost" type="button" :disabled="isDrawing" @click="handleDraw(1)">
            祈愿 ×1
          </UiButton>
          <UiButton type="button" :disabled="isDrawing" @click="handleDraw(10)">
            祈愿 ×10
          </UiButton>
          <p class="hint" v-if="drawError">{{ drawError }}</p>
        </div>
      </div>

      <section class="results" v-if="lastResults.length">
        <header>
          <h3>祈愿结果</h3>
          <span v-if="lastSummary">
            SSR {{ lastSummary.SSR }} · SR {{ lastSummary.SR }} · Focus {{ lastSummary.targetHits }}
          </span>
        </header>
        <div class="result-grid">
          <UiCard
            v-for="item in lastResults"
            :key="item.id"
            as="article"
            class="result-card"
            padding="md"
            :class="item.rarity.toLowerCase()"
          >
            <img :src="item.portrait" :alt="item.name" />
            <div>
              <h4>{{ item.name }}</h4>
              <p>{{ item.faction }}</p>
              <span class="rarity-pill">{{ item.rarity }}</span>
              <span v-if="item.isTarget" class="target-pill">Focus</span>
            </div>
          </UiCard>
        </div>
      </section>
    </UiPanel>

    <UiPanel
      v-else
      as="section"
      class="memory-panel"
      padding="lg"
      tone="tinted"
    >
      <div class="memory-column">
        <UiPanel class="ep-box" padding="md">
          <h3>探索兑换</h3>
          <p>当前 EP：<strong>{{ availableEp }}</strong></p>
          <p class="detail">每 {{ EP_COST_PER_PRISM }} EP 兑换 1 枚记忆棱镜</p>
          <div class="ep-actions">
            <UiButton size="sm" type="button" :disabled="craftableCount < 1" @click="redeemPrism(1)">
              兑换 1 枚
            </UiButton>
            <UiButton
              size="sm"
              variant="ghost"
              type="button"
              :disabled="craftableCount < 1"
              @click="redeemPrism(craftableCount)"
            >
              全部兑换 (×{{ craftableCount }})
            </UiButton>
          </div>
          <p class="hint" v-if="redeemMessage">{{ redeemMessage }}</p>
        </UiPanel>

        <UiPanel class="prism-box" padding="md">
          <header>
            <h3>棱镜仓库</h3>
            <span>{{ prismList.length }} 枚</span>
          </header>
          <ul>
            <li
              v-for="prism in prismList"
              :key="prism.id"
              :class="{ active: prism.id === selectedPrismId }"
              @click="selectPrism(prism.id)"
            >
              <div>
                <strong>{{ worldName(prism.worldId) }}</strong>
                <span>{{ formatRarity(prism.rarity) }}</span>
              </div>
              <small>{{ formatTime(prism.obtainedAt) }}</small>
            </li>
          </ul>
          <UiButton type="button" :disabled="!selectedPrismId" @click="playSelectedPrism">
            载入当前棱镜
          </UiButton>
          <p class="hint" v-if="memoryMessage">{{ memoryMessage }}</p>
        </UiPanel>
      </div>

      <div class="memory-column">
        <div class="world-grid">
          <UiCard v-for="world in worldList" :key="world.id" class="world-card" padding="md">
            <div class="world-head">
              <h4>{{ world.name }}</h4>
              <span>{{ world.progress.obtained }}/{{ world.progress.total }}</span>
            </div>
            <div class="progress-bar">
              <div class="progress-fill" :style="{ width: `${worldProgressPercent(world.progress)}%` }"></div>
            </div>
            <p>{{ world.description }}</p>
          </UiCard>
        </div>

        <UiPanel class="playback" as="section" padding="md" v-if="lastPlayback.cards.length">
          <header>
            <h3>上次播放</h3>
            <span>{{ worldName(lastPlayback.prism?.worldId) }} · {{ formatTime(lastPlayback.timestamp) }}</span>
          </header>
          <div class="result-grid">
            <UiCard
              v-for="card in lastPlayback.cards"
              :key="card.cardId"
              as="article"
              class="result-card"
              padding="md"
              :class="card.rarity?.toLowerCase()"
            >
              <img :src="card.cg" :alt="card.variant" />
              <div>
                <h4>{{ card.variant }}</h4>
                <p>{{ card.story }}</p>
                <span class="rarity-pill">{{ card.rarity }}</span>
              </div>
            </UiCard>
          </div>
        </UiPanel>
      </div>
    </UiPanel>
  </main>
</template>

<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import UiButton from '@/shared/ui/UiButton.vue'
import UiCard from '@/shared/ui/UiCard.vue'
import UiPanel from '@/shared/ui/UiPanel.vue'
import UiWindow from '@/shared/ui/UiWindow.vue'
import { AFFINITY_CONFIG } from './data/mockData'
import { useGachaStore } from './store/useGachaStore'
import { EP_COST_PER_PRISM, useProgressionStore } from '../../shared/stores/useProgressionStore'

const gachaStore = useGachaStore()
const progressionStore = useProgressionStore()

const currentTab = ref('affinity')
const drawError = ref('')
const memoryMessage = ref('')
const redeemMessage = ref('')
const isDrawing = ref(false)

const wallet = computed(() => gachaStore.wallet)
const affinity = computed(() => gachaStore.affinity)
const affinityRates = computed(() => gachaStore.affinityRates)
const pityRules = AFFINITY_CONFIG.pityRules
const focusCharacter = computed(() => gachaStore.focusCharacter)
const lastSummary = computed(() => gachaStore.lastDraw?.summary ?? null)
const lastResults = computed(() => gachaStore.lastDraw?.results ?? gachaStore.affinity.lastResults ?? [])
const affinityProgress = computed(() => Math.round((affinity.value.progress ?? 0) * 100))

const prismList = computed(() => gachaStore.prismList)
const selectedPrismId = computed(() => gachaStore.memory.selectedPrismId)
const worldList = computed(() => gachaStore.worldList)
const lastPlayback = computed(() => gachaStore.memory.lastPlayback)

const availableEp = computed(() => progressionStore.totalEp)
const craftableCount = computed(() => Math.floor(availableEp.value / EP_COST_PER_PRISM))

function switchTab(tab) {
  currentTab.value = tab
}

function formatPercent(value) {
  return `${(value * 100).toFixed(2)}%`
}

function formatTime(timestamp) {
  if (!timestamp) return '刚刚'
  return new Intl.DateTimeFormat('zh-CN', {
    hour: '2-digit',
    minute: '2-digit',
    month: '2-digit',
    day: '2-digit'
  }).format(new Date(timestamp))
}

function formatRarity(rarity = '') {
  if (rarity === 'SSR') return 'SSR 星辉'
  if (rarity === 'SR') return 'SR 共鸣'
  return 'R 余晖'
}

function worldName(worldId) {
  const world = worldList.value.find((item) => item.id === worldId)
  return world ? world.name : '未知世界'
}

function worldProgressPercent(progress) {
  const total = progress?.total || 0
  if (!total) return 0
  return Math.round(((progress.obtained || 0) / total) * 100)
}

async function handleDraw(count) {
  drawError.value = ''
  isDrawing.value = true
  const result = gachaStore.performAffinityDraw(count)
  isDrawing.value = false
  if (!result.ok) {
    drawError.value = '灵魄不足，无法进行抽卡。'
  }
}

function selectPrism(prismId) {
  gachaStore.setSelectedPrism(prismId)
}

function playSelectedPrism() {
  memoryMessage.value = ''
  const result = gachaStore.playSelectedPrism()
  if (!result.ok) {
    memoryMessage.value = '需要先选择一枚可用棱镜。'
  } else {
    memoryMessage.value = `已播放 ${result.cards.length} 张记忆卡。`
  }
}

function redeemPrism(count) {
  redeemMessage.value = ''
  if (craftableCount.value < 1) {
    redeemMessage.value = '探索点不足。'
    return
  }
  const actual = Math.min(count, craftableCount.value)
  const crafted = progressionStore.redeemPrismsWithEp(actual, EP_COST_PER_PRISM)
  if (!crafted) {
    redeemMessage.value = '兑换失败，请检查 EP。'
    return
  }
  for (let i = 0; i < crafted; i += 1) {
    gachaStore.addCraftedPrism()
  }
  redeemMessage.value = `兑换成功，获得 ${crafted} 枚棱镜。`
}
</script>

<style scoped>
.gacha-mode {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  padding: clamp(1.5rem, 4vw, 3rem) clamp(1rem, 4vw, 3rem) 3rem;
}

.hero {
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.95), rgba(242, 235, 223, 0.9));
}

.hero__row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-3);
}

.back {
  text-decoration: none;
  letter-spacing: 0.12em;
  color: var(--color-text-muted);
  border-bottom: 1px solid transparent;
}

.back:hover {
  border-bottom-color: var(--color-border-strong);
}

.tabs {
  display: inline-flex;
  gap: var(--space-2);
  background: var(--color-bg-muted);
  border: 1px solid var(--color-border-strong);
  border-radius: 2px;
  padding: 4px;
}

.tabs button {
  border: none;
  background: transparent;
  font-weight: 600;
  letter-spacing: 0.08em;
  padding: 6px 12px;
  cursor: pointer;
  color: var(--color-text-muted);
}

.tabs button.active {
  background: var(--color-bg-elevated);
  border: 1px solid var(--color-border-strong);
  color: var(--color-text-strong);
}

.hero__hint {
  margin-top: var(--space-2);
  color: var(--color-text-subtle);
  font-size: 0.85rem;
}

.affinity-panel {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.affinity-focus {
  display: grid;
  grid-template-columns: minmax(180px, 280px) 1fr;
  gap: var(--space-4);
  align-items: center;
}

.portrait {
  margin: 0;
  border: 1px solid var(--color-border-subtle);
  background: var(--color-bg-elevated);
  padding: var(--space-2);
}

.portrait img {
  width: 100%;
  border-radius: 4px;
}

.focus-copy h1 {
  margin: 0;
  font-size: 2rem;
  font-family: var(--font-family-heading);
}

.focus-copy .subtitle {
  margin: var(--space-2) 0;
  color: var(--color-text-muted);
}

.progress {
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: var(--space-2);
  align-items: center;
  margin-top: var(--space-3);
  font-size: 0.9rem;
}

.progress .bar {
  height: 6px;
  background: var(--color-border-subtle);
  border-radius: 999px;
  overflow: hidden;
}

.progress .fill {
  height: 100%;
  background: linear-gradient(90deg, var(--color-mode-gacha), var(--color-mode-story));
}

.wallet-badge {
  margin-top: var(--space-2);
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  padding: 4px 10px;
  border: 1px solid var(--color-border-strong);
  background: var(--color-bg-muted);
  letter-spacing: 0.08em;
}

.affinity-draw {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.rate-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: var(--space-3);
}

.rate-card span {
  font-size: 0.85rem;
  color: var(--color-text-muted);
}

.rate-card strong {
  font-size: 1.4rem;
}

.controls {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  align-items: center;
}

.results {
  margin-top: var(--space-4);
}

.results header {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: var(--space-2);
  align-items: baseline;
}

.result-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--space-3);
  margin-top: var(--space-3);
}

.result-card {
  display: grid;
  grid-template-columns: 60px 1fr;
  gap: var(--space-2);
  align-items: center;
}

.result-card img {
  width: 60px;
  height: 72px;
  object-fit: cover;
  border-radius: 4px;
  border: 1px solid var(--color-border-subtle);
}

.rarity-pill,
.target-pill {
  display: inline-flex;
  padding: 2px 8px;
  border: 1px solid var(--color-border-subtle);
  border-radius: 2px;
  font-size: 0.75rem;
  margin-right: 6px;
}

.rarity-pill {
  background: rgba(147, 178, 153, 0.2);
}

.target-pill {
  background: rgba(211, 160, 175, 0.2);
  border-color: rgba(211, 160, 175, 0.6);
}

.memory-panel {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--space-4);
}

.memory-column {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.ep-box,
.prism-box {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.ep-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.prism-box ul {
  list-style: none;
  padding: 0;
  margin: 0;
  max-height: 220px;
  overflow: auto;
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.prism-box li {
  padding: var(--space-2) var(--space-3);
  border: 1px solid var(--color-border-subtle);
  border-radius: 2px;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  font-size: 0.85rem;
}

.prism-box li.active {
  border-color: var(--color-mode-gacha);
  background: rgba(193, 160, 122, 0.15);
}

.world-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: var(--space-3);
}

.world-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: var(--space-1);
}

.progress-bar {
  height: 4px;
  background: var(--color-border-subtle);
  border-radius: 999px;
  overflow: hidden;
  margin: var(--space-2) 0;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, var(--color-mode-story), var(--color-mode-explorer));
}

.playback header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}

.hint {
  font-size: 0.75rem;
  color: var(--color-text-muted);
}

.detail {
  font-size: 0.85rem;
  color: var(--color-text-muted);
}

@media (max-width: 768px) {
  .affinity-focus {
    grid-template-columns: 1fr;
  }

  .hero__row {
    flex-direction: column;
    align-items: flex-start;
  }

  .controls,
  .ep-actions {
    flex-direction: column;
    align-items: stretch;
  }
}
</style>
