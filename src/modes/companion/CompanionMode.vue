<template>
  <main class="companion-page">
    <UiWindow class="companion-head" padding="lg">
      <div class="companion-head__row">
        <RouterLink class="back" to="/">← 返回模式选择</RouterLink>
        <div class="companion-head__persona">
          <figure v-if="persona.portrait" class="persona-avatar">
            <img :src="persona.portrait" :alt="persona.name" />
          </figure>
          <div class="persona-meta">
            <p class="text-eyebrow">Bound Companion</p>
            <h1 class="persona-name">{{ persona.name }}</h1>
            <p class="persona-summary">
              {{ persona.summary }}
              <span v-if="persona.isSample" class="persona-tag">示例 / Demo</span>
            </p>
            <div v-if="persona.traits && persona.traits.length" class="persona-traits">
              <UiBadge
                v-for="tag in persona.traits"
                :key="tag"
                size="sm"
                tone="maker"
              >
                {{ tag }}
              </UiBadge>
            </div>
          </div>
        </div>
        <div class="companion-head__status">
          <div class="relationship-block">
            <span class="label">关系进度</span>
            <strong>{{ relationshipLabel }}</strong>
          </div>
          <p class="mood">{{ mood }}</p>
        </div>
      </div>
      <div class="companion-head__modes">
        <UiSegmentedControl
          v-model="subModeModel"
          :options="modeOptions"
          label="Companion sub modes"
        />
      </div>
    </UiWindow>

    <section v-if="subModeModel === 'A'" class="mode-a-grid">
      <UiPanel class="mode-a__chat" padding="lg">
        <header class="section-head">
          <div>
            <h2>模式 A · 私密陪伴房间</h2>
            <p class="sub">和 {{ persona.name }} 聊聊今天的故事。</p>
          </div>
        </header>
        <div ref="chatRef" class="chat-log scroll-shadow">
          <div
            v-for="(entry, index) in chatLog"
            :key="index"
            :class="['bubble', `bubble--${entry.role.toLowerCase()}`]"
          >
            <span class="bubble__role">{{ entry.role === 'Player' ? '你' : persona.name }}</span>
            <p>{{ entry.text }}</p>
          </div>
          <p v-if="!chatLog.length" class="placeholder">
            先发一条消息，让崽崽知道你来了。
          </p>
        </div>
        <form class="chat-composer" @submit.prevent="handleSend">
          <textarea
            v-model="chatInput"
            placeholder="输入想和崽崽说的话，Enter 发送"
            @keydown.enter.exact.prevent="handleSend"
          ></textarea>
          <UiButton type="submit">发送</UiButton>
        </form>
      </UiPanel>

      <div class="mode-a__side">
        <UiPanel class="shadow-panel" padding="lg">
          <header class="section-head">
            <div>
              <h2>分身动态流</h2>
              <p class="sub">看看今天崽崽的分身都去了哪些世界。</p>
            </div>
          </header>
          <div v-if="availableShadowTags.length" class="shadow-filters">
            <UiButton
              v-for="tag in ['all', ...availableShadowTags]"
              :key="tag"
              size="sm"
              variant="ghost"
              type="button"
              :pressed="shadowFilter === tag"
              @click="setShadowFilter(tag)"
            >
              {{ tag === 'all' ? '全部' : tag }}
            </UiButton>
          </div>
          <div v-if="tagSummary.length" class="tag-summary">
            <span class="label">口碑标签：</span>
            <span
              v-for="item in tagSummary"
              :key="item.tag"
              class="tag-pill"
            >
              {{ item.tag }} × {{ item.count }}
            </span>
          </div>
          <ul v-if="shadowActivities.length" class="shadow-list">
            <li v-for="activity in shadowActivities" :key="activity.id" class="shadow-item">
              <div class="shadow-item__header">
                <strong>{{ activity.worldName }}</strong>
                <small>{{ formatTime(activity.timestamp) }}</small>
              </div>
              <p class="shadow-item__desc">{{ activity.description }}</p>
              <div class="shadow-item__tags">
                <UiBadge
                  v-for="tag in activity.tags"
                  :key="tag"
                  tone="explorer"
                  size="sm"
                >
                  {{ tag }}
                </UiBadge>
              </div>
            </li>
          </ul>
          <p v-else class="placeholder">你的崽崽分身今天还没有出门打工。</p>
        </UiPanel>

        <UiPanel class="work-panel" padding="lg">
          <header class="section-head">
            <div>
              <h2>分身打工 · EP 联动</h2>
              <p class="sub">派崽崽的分身去打工，结算后获得 EP（仅本地 Demo）。</p>
            </div>
          </header>
          <ul class="job-list">
            <li v-for="job in shadowJobs" :key="job.id" class="job-item">
              <label>
                <input
                  v-model="selectedJobIdsProxy"
                  type="checkbox"
                  :value="job.id"
                />
                <div class="job-body">
                  <strong>{{ job.name }}</strong>
                  <p>{{ job.description }}</p>
                  <span class="ep">+{{ job.epReward }} EP</span>
                </div>
              </label>
            </li>
          </ul>
          <UiButton type="button" :disabled="!selectedJobIdsProxy.length" @click="handleSettleJobs">
            结算所选打工
          </UiButton>
          <p class="hint">今日通过打工已获得 EP：{{ settledEpToday }}</p>
          <p v-if="lastSettlementSummary" class="hint">
            本次结算 {{ lastSettlementSummary.jobCount }} 项，共
            {{ lastSettlementSummary.totalEp }} EP。
          </p>
        </UiPanel>
      </div>
    </section>

    <section v-else class="mode-b-grid">
      <UiPanel class="stage-panel" padding="lg">
        <header class="section-head">
          <div>
            <h2>模式 B · 全服争宠舞台（Demo）</h2>
            <p class="sub">本地模拟的排行榜与公屏，不连接真实服务器。</p>
          </div>
        </header>
        <div class="stage-feed">
          <p v-for="item in stageFeed" :key="item.id" class="feed-item">
            {{ item.text }}
          </p>
          <p v-if="!stageFeed.length" class="placeholder">
            舞台准备中，先从一次应援开始吧。
          </p>
        </div>
      </UiPanel>

      <UiPanel class="leaderboard-panel" padding="lg">
        <header class="section-head">
          <div>
            <h3>应援贡献榜（本地 Demo）</h3>
            <p class="sub">通过应援操作提升你的排名。</p>
          </div>
        </header>
        <ol class="leaderboard">
          <li
            v-for="(entry, index) in supporters"
            :key="entry.id"
            :class="['leaderboard-item', { 'is-player': entry.id === 'player' }]"
          >
            <span class="rank">#{{ index + 1 }}</span>
            <span class="name">{{ entry.id === 'player' ? playerNickname : entry.name }}</span>
            <span class="score">{{ entry.contribution }}</span>
          </li>
        </ol>
        <div class="support-actions">
          <UiButton size="sm" type="button" @click="support('cheer')">
            应援呼喊 ×1
          </UiButton>
          <UiButton size="sm" variant="ghost" type="button" @click="support('gift-small')">
            送小礼物 ×1
          </UiButton>
          <UiButton size="sm" variant="ghost" type="button" @click="support('gift-large')">
            送大应援包 ×1
          </UiButton>
        </div>
        <p class="hint">所有数据均为本地模拟，用于演示“争宠”氛围。</p>
      </UiPanel>
    </section>
  </main>
</template>

<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import UiBadge from '@/shared/ui/UiBadge.vue'
import UiButton from '@/shared/ui/UiButton.vue'
import UiPanel from '@/shared/ui/UiPanel.vue'
import UiSegmentedControl from '@/shared/ui/UiSegmentedControl.vue'
import UiWindow from '@/shared/ui/UiWindow.vue'
import { useCompanionStore } from './store/useCompanionStore'
import { useCompanionPersonaStore } from '@/shared/stores/useCompanionPersonaStore'

const companion = useCompanionStore()
const personaStore = useCompanionPersonaStore()

const persona = computed(() => personaStore.activePersona)
const chatLog = computed(() => companion.chatLog)
const relationshipLabel = computed(() => companion.relationshipLabel)
const mood = computed(() => companion.mood)

const modeOptions = [
  { value: 'A', label: '模式 A·独属陪伴' },
  { value: 'B', label: '模式 B·争宠舞台' },
]

const subModeModel = computed({
  get: () => companion.activeSubMode,
  set: (value) => companion.setSubMode(value),
})

const chatInput = ref('')
const chatRef = ref(null)

const shadowFilter = computed(() => companion.shadowFilterTag)
const shadowActivities = computed(() => companion.filteredShadowActivities)
const tagSummary = computed(() => companion.tagSummary)
const availableShadowTags = computed(() => companion.availableTags)

const shadowJobs = computed(() => companion.shadowJobs)
const selectedJobIdsProxy = computed({
  get: () => companion.selectedJobIds,
  set: (value) => companion.setSelectedJobIds(value),
})
const settledEpToday = computed(() => companion.settledEpToday)
const lastSettlementSummary = computed(() => companion.lastSettlementSummary)

const supporters = computed(() => companion.sortedSupporters)
const stageFeed = computed(() => companion.stageFeed)
const playerNickname = computed(() => companion.playerNickname)

function handleSend() {
  const text = chatInput.value.trim()
  if (!text) return
  companion.sendPrivateMessage(text, persona.value)
  chatInput.value = ''
  scrollChatToBottom()
}

function scrollChatToBottom() {
  nextTick(() => {
    if (chatRef.value) {
      chatRef.value.scrollTop = chatRef.value.scrollHeight
    }
  })
}

watch(chatLog, () => scrollChatToBottom(), { deep: true })

function setShadowFilter(tag) {
  companion.setShadowFilter(tag)
}

function handleSettleJobs() {
  const result = companion.settleSelectedJobs()
  if (result && result.ok) {
    // EP 联动通过 shared progression store 展示在 Explorer / Gacha 中
  }
}

function support(kind) {
  companion.performSupportAction(kind)
}

function formatTime(ts) {
  if (!ts) return ''
  const date = new Date(ts)
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  const h = String(date.getHours()).padStart(2, '0')
  const mm = String(date.getMinutes()).padStart(2, '0')
  return `${m}/${d} ${h}:${mm}`
}
</script>

<style scoped>
.companion-page {
  min-height: 100vh;
  padding: clamp(1.5rem, 4vw, 3.5rem) clamp(1rem, 4vw, 3rem) 4rem;
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.companion-head__row {
  display: grid;
  grid-template-columns: minmax(0, 2.3fr) minmax(0, 1fr);
  gap: var(--space-4);
  align-items: center;
}

.back {
  grid-column: 1 / -1;
  text-decoration: none;
  color: var(--color-text-muted);
  letter-spacing: 0.16em;
}

.companion-head__persona {
  display: flex;
  gap: var(--space-3);
  align-items: center;
}

.persona-avatar {
  margin: 0;
  width: 96px;
  height: 96px;
  border-radius: 4px;
  overflow: hidden;
  border: 1px solid var(--color-border-subtle);
}

.persona-avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.persona-meta {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.persona-name {
  margin: 0;
  font-size: clamp(1.6rem, 4vw, 2.4rem);
  font-family: var(--font-family-heading);
}

.persona-summary {
  margin: 0;
  color: var(--color-text-muted);
  font-size: 0.9rem;
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.persona-tag {
  padding: 2px 8px;
  border-radius: 999px;
  border: 1px solid var(--color-border-subtle);
  font-size: 0.75rem;
}

.persona-traits {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-1);
}

.companion-head__status {
  justify-self: end;
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  align-items: flex-end;
}

.relationship-block {
  padding: var(--space-2) var(--space-3);
  border-radius: 4px;
  border: 1px solid var(--color-border-strong);
  background: var(--color-bg-muted);
  text-align: right;
}

.relationship-block .label {
  display: block;
  font-size: 0.8rem;
  letter-spacing: 0.16em;
  color: var(--color-text-subtle);
}

.relationship-block strong {
  font-size: 1.2rem;
}

.mood {
  margin: 0;
  max-width: 240px;
  text-align: right;
  font-size: 0.9rem;
  color: var(--color-text-muted);
}

.companion-head__modes {
  margin-top: var(--space-3);
}

.mode-a-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(0, 1.1fr);
  gap: var(--space-4);
}

.mode-a__chat {
  display: grid;
  grid-template-rows: auto 1fr auto;
  gap: var(--space-3);
}

.section-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}

.section-head h2,
.section-head h3 {
  margin: 0;
}

.section-head .sub {
  margin: 4px 0 0;
  color: var(--color-text-muted);
  font-size: 0.9rem;
}

.chat-log {
  min-height: 220px;
  max-height: 360px;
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

.bubble--companion {
  justify-self: start;
  border-color: rgba(147, 178, 153, 0.6);
  background: rgba(147, 178, 153, 0.18);
}

.bubble__role {
  font-size: 0.75rem;
  letter-spacing: 0.3em;
  opacity: 0.7;
}

.placeholder {
  margin: 0;
  color: var(--color-text-subtle);
  text-align: center;
}

.chat-composer {
  display: grid;
  gap: var(--space-2);
}

.chat-composer textarea {
  min-height: 80px;
  padding: var(--space-3);
  border-radius: 4px;
  border: 1px solid var(--color-border-subtle);
  background: var(--color-bg-elevated);
  color: var(--color-text-strong);
}

.mode-a__side {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.shadow-filters {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
  margin-bottom: var(--space-2);
}

.tag-summary {
  margin-bottom: var(--space-2);
  font-size: 0.85rem;
}

.tag-pill {
  display: inline-flex;
  margin-left: var(--space-2);
  padding: 2px 8px;
  border-radius: 999px;
  border: 1px solid var(--color-border-subtle);
}

.shadow-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: var(--space-2);
}

.shadow-item {
  border: 1px solid var(--color-border-subtle);
  border-radius: 4px;
  padding: var(--space-2) var(--space-3);
}

.shadow-item__header {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 4px;
}

.shadow-item__header small {
  color: var(--color-text-subtle);
  font-size: 0.75rem;
}

.shadow-item__desc {
  margin: 0 0 4px;
}

.shadow-item__tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-1);
}

.work-panel {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.job-list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: var(--space-2);
}

.job-item label {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: var(--space-2);
  align-items: flex-start;
}

.job-item input[type='checkbox'] {
  margin-top: 4px;
}

.job-body {
  border-radius: 4px;
  border: 1px solid var(--color-border-subtle);
  padding: var(--space-2) var(--space-3);
  background: var(--color-bg-elevated);
}

.job-body p {
  margin: 4px 0 6px;
  color: var(--color-text-muted);
  font-size: 0.9rem;
}

.job-body .ep {
  font-size: 0.85rem;
}

.hint {
  margin: 4px 0 0;
  font-size: 0.8rem;
  color: var(--color-text-subtle);
}

.mode-b-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 1.1fr);
  gap: var(--space-4);
}

.stage-panel {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.stage-feed {
  min-height: 220px;
  max-height: 360px;
  padding-right: 6px;
  overflow-y: auto;
  display: grid;
  gap: var(--space-2);
}

.feed-item {
  margin: 0;
  padding: var(--space-2) var(--space-3);
  border-radius: 4px;
  border: 1px solid var(--color-border-subtle);
  background: var(--color-bg-elevated);
  font-size: 0.9rem;
}

.leaderboard-panel {
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.leaderboard {
  list-style: none;
  padding: 0;
  margin: 0;
  display: grid;
  gap: var(--space-2);
}

.leaderboard-item {
  display: grid;
  grid-template-columns: 48px 1fr auto;
  gap: var(--space-2);
  align-items: center;
  padding: var(--space-2) var(--space-3);
  border-radius: 4px;
  border: 1px solid var(--color-border-subtle);
  background: var(--color-bg-elevated);
}

.leaderboard-item.is-player {
  border-color: var(--color-mode-gacha);
  background: rgba(193, 160, 122, 0.16);
}

.rank {
  font-weight: 600;
}

.name {
  font-weight: 600;
}

.score {
  text-align: right;
}

.support-actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

@media (max-width: 900px) {
  .companion-head__row {
    grid-template-columns: 1fr;
  }

  .companion-head__status {
    align-items: flex-start;
  }

  .mode-a-grid,
  .mode-b-grid {
    grid-template-columns: 1fr;
  }
}
</style>
