<template>
  <main class="shell-page">
    <section class="shell-hero-section">
      <div class="maple-fall-layer" aria-hidden="true">
        <span
          v-for="leaf in leaves"
          :key="leaf.id"
          class="maple-leaf"
          :style="leaf.style"
        >
          🍁
        </span>
      </div>
      <div class="shell-hero-inner main-container">
        <header class="shell-brand">
          <img src="/Last Autumn log.png" alt="Last Autumn" class="shell-brand__logo" />
        </header>

        <div class="shell-hero-grid">
          <div class="shell-hero-copy">
            <p class="shell-hero__eyebrow">Pixel HUD Pals</p>
            <h1 class="shell-hero__title">Find your next one</h1>
            <div class="shell-hero__actions">
              <RouterLink
                v-if="activeMode"
                class="shell-hero__primary-cta"
                :to="activeMode.route"
              >
                进入 {{ activeMode.title }}
              </RouterLink>
              <button type="button" class="shell-hero__secondary-cta" @click="toggleAllModes">
                {{ showAllModes ? '收起所有模式' : '浏览所有模式' }}
              </button>
            </div>
          </div>

          <div class="shell-hero-preview">
            <div class="shell-modes__preview">
              <transition name="mode-slide" mode="out-in">
                <UiCard
                  v-if="activeMode"
                  :key="activeIndex"
                  class="mode-card"
                  :accent="activeMode.key"
                  padding="lg"
                >
                  <header class="mode-card__head">
                    <UiBadge size="sm" :tone="activeMode.key">{{ activeMode.chip }}</UiBadge>
                    <h2>{{ activeMode.title }}</h2>
                  </header>
                  <p class="mode-card__summary">
                    <span
                      v-for="(word, index) in summaryWords"
                      :key="`${word}-${index}`"
                      class="mode-summary__word"
                      :style="{ '--delay': `${index * 0.02}s` }"
                    >
                      {{ word }}&nbsp;
                    </span>
                  </p>
                  <ul class="mode-card__points">
                    <li v-for="point in activeMode.points" :key="point">
                      {{ point }}
                    </li>
                  </ul>
                  <RouterLink class="mode-card__cta-link" :to="activeMode.route">
                    <span class="mode-card__cta">进入 {{ activeMode.title }}</span>
                  </RouterLink>
                </UiCard>
              </transition>

              <div class="shell-modes__controls">
                <button type="button" class="nav-button" @click="showPrev">
                  <span class="nav-icon nav-icon--left">←</span>
                </button>
                <span class="nav-indicator">{{ activeIndex + 1 }} / {{ modes.length }}</span>
                <button type="button" class="nav-button" @click="showNext">
                  <span class="nav-icon nav-icon--right">→</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="hero-character">
        <img src="/7.png" alt="主角立绘" />
      </div>
    </section>

    <transition name="modes-all">
      <section v-if="showAllModes" class="shell-all-modes">
        <div class="shell-all-modes-inner main-container">
          <div class="shell-all-modes__header">
            <p class="shell-all-modes__eyebrow">All HUD Modes</p>
            <h2 class="shell-all-modes__title">一次性浏览四种玩法。</h2>
          </div>
          <div class="shell-all-modes__track">
            <UiCard
              v-for="mode in modes"
              :key="mode.key"
              class="shell-all-modes__card"
              :accent="mode.key"
              padding="md"
            >
              <header class="mode-card__head">
                <UiBadge size="sm" :tone="mode.key">{{ mode.chip }}</UiBadge>
                <h3>{{ mode.title }}</h3>
              </header>
              <p class="mode-card__summary">{{ mode.summary }}</p>
              <ul class="mode-card__points">
                <li v-for="point in mode.points" :key="point">
                  {{ point }}
                </li>
              </ul>
              <RouterLink class="mode-card__cta-link" :to="mode.route">
                <span class="mode-card__cta">进入 {{ mode.title }}</span>
              </RouterLink>
            </UiCard>
          </div>
        </div>
      </section>
    </transition>
  </main>
</template>

<script setup>
import { computed, ref, onMounted, onUnmounted } from 'vue'
import { RouterLink } from 'vue-router'

import UiBadge from '@/shared/ui/UiBadge.vue'
import UiCard from '@/shared/ui/UiCard.vue'
import UiWindow from '@/shared/ui/UiWindow.vue'

const modes = [
  {
    key: 'story',
    title: '故事模式',
    chip: '双线叙事',
    route: '/story',
    summary: '在玩家驱动和自动 Rewrite 两个子模式间切换，体验双线故事。',
    points: ['脚本驱动对话与背景', '玩家输入推进剧情', '自动播放与 Rewrite 切换'],
  },
  {
    key: 'gacha',
    title: '祈愿卡池',
    chip: 'Affinity RNG',
    route: '/gacha',
    summary: '通过好感度系统与软硬保底，体验贴近成品游戏的抽卡循环。',
    points: ['基于探索点联动', '软保底与硬保底', '双面板像素 HUD'],
  },
  {
    key: 'maker',
    title: '角色工坊',
    chip: 'Persona Forge',
    route: '/maker',
    summary: '通过标签组合打造 NPC 形象，并直接在同一 HUD 内试聊。',
    points: ['特质标签拼装', '实时立绘预览', '模板化私聊回复'],
  },
  {
    key: 'explorer',
    title: '世界探索',
    chip: 'World Hopping',
    route: '/explorer',
    summary: '在不同世界中遇见 NPC，推进好感并解锁专属剧情卡片。',
    points: ['刷新世界池', 'NPC 训练与好感', '探索点奖励回流'],
  },
  {
    key: 'companion',
    title: '陪伴模式',
    chip: 'Companion',
    route: '/companion',
    summary: '绑定一个长期陪伴的崽崽，在私密房间和争宠舞台之间切换体验。',
    points: ['绑定 Maker 保存的崽崽或示例角色', '模式 A：私聊 + 关系进度 + 分身动态', '模式 B：本地 Demo 级争宠舞台'],
  },
]

const activeIndex = ref(0)
const activeMode = computed(() => modes[activeIndex.value] || null)
const showAllModes = ref(false)

const LEAF_COUNT = 16

const leaves = Array.from({ length: LEAF_COUNT }, (_, index) => {
  const randomBetween = (min, max) => Math.random() * (max - min) + min
  const startX = randomBetween(-5, 100)
  const drift = randomBetween(-12, 12)

  return {
    id: `maple-${index}`,
    style: {
      '--start-x': `${startX}vw`,
      '--end-x': `${startX + drift}vw`,
      '--fall-duration': `${randomBetween(9, 15)}s`,
      '--fall-delay': `${randomBetween(0, 8)}s`,
      '--leaf-size': `${randomBetween(18, 34)}px`,
      '--spin-direction': Math.random() > 0.5 ? '1' : '-1',
    },
  }
})

const summaryWords = computed(() => {
  if (!activeMode.value || !activeMode.value.summary) return []
  return String(activeMode.value.summary).split(/\s+/)
})

function showNext() {
  activeIndex.value = (activeIndex.value + 1) % modes.length
}

function showPrev() {
  activeIndex.value = (activeIndex.value - 1 + modes.length) % modes.length
}

function goToIndex(index) {
  if (index < 0 || index >= modes.length) return
  activeIndex.value = index
}

function toggleAllModes() {
  showAllModes.value = !showAllModes.value
}

onMounted(() => {
  document.documentElement.classList.add('shell-no-scroll')
  document.body.classList.add('shell-no-scroll')
})

onUnmounted(() => {
  document.documentElement.classList.remove('shell-no-scroll')
  document.body.classList.remove('shell-no-scroll')
})
</script>

<style scoped>
.shell-page {
  --shell-hero-height: 100vh;
  --shell-hero-grid-columns-left: 1.05fr;
  --shell-hero-grid-columns-right: 0.95fr;
  --shell-hero-grid-gap: clamp(2rem, 5vw, 4rem);
  --shell-hero-copy-max-width: 32rem;
  --shell-hero-lead-max-width: 30rem;
  --shell-hero-preview-min-height: 280px;
  --shell-hero-window-max-width: 360px;
  --shell-hero-window-primary-translate-x: 10%;
  --shell-hero-character-padding-right: clamp(0px, 2vw, 24px);
  --shell-hero-character-offset-x: 240px;
  --shell-hero-character-height: 100vh;
  --shell-hero-character-shadow: -6px 20px 30px rgba(74, 52, 38, 0.25);
  --shell-hero-character-mask-soft-start: 12%;
  --shell-hero-character-mask-hard-start: 28%;
  --shell-hero-character-mask-hard-end: 78%;

  display: flex;
  flex-direction: column;
}

.shell-hero-section {
  position: relative;
  min-height: var(--shell-hero-height);
  display: flex;
  align-items: center;
  background:
    linear-gradient(180deg, rgba(247, 244, 239, 0.9), rgba(243, 238, 231, 0.96)),
    url('/hero-cta-bg.webp') center/cover no-repeat;
  border-bottom: 1px solid var(--color-border-subtle);
  overflow: hidden;
}

.shell-hero-inner {
  position: relative;
  padding-block: var(--section-padding-vertical-md);
  overflow: visible;
  z-index: 2;
}

.shell-brand {
  display: flex;
  align-items: baseline;
  margin-bottom: var(--space-4);
}

.shell-brand__logo {
  margin: 0;
  display: block;
  height: 64px;
  width: auto;
  object-fit: contain;
}

.shell-hero-grid {
  display: grid;
  grid-template-columns:
    minmax(0, var(--shell-hero-grid-columns-left))
    minmax(0, var(--shell-hero-grid-columns-right));
  gap: var(--shell-hero-grid-gap);
  align-items: center;
}

.shell-hero-copy {
  max-width: var(--shell-hero-copy-max-width);
}

.shell-hero__eyebrow {
  margin: 0 0 var(--space-2);
  font-size: var(--font-size-caption);
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: var(--color-text-subtle);
}

.shell-hero__title {
  margin: 0 0 var(--space-3);
  font-family: var(--font-family-display-serif);
  font-size: var(--font-size-display-lg);
  line-height: var(--line-height-heading-tight);
}

.shell-hero__lead {
  margin: 0;
  font-size: var(--font-size-body);
  color: var(--color-text-muted);
  max-width: var(--shell-hero-lead-max-width);
}

.shell-hero__actions {
  margin-top: var(--space-4);
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
}

.shell-hero__primary-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.75rem 1.8rem;
  border-radius: 999px;
  border: var(--window-border-thickness) solid var(--button-border);
  background-image: linear-gradient(180deg, #ffe1eb, #ff6183);
  box-shadow: var(--shadow-soft);
  font-family: var(--font-family-compact-sans);
  font-size: 0.85rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-decoration: none;
  color: var(--color-text-main);
  cursor: pointer;
  transition: transform 150ms ease-out, box-shadow 150ms ease-out;
}

.shell-hero__primary-cta:hover {
  transform: translate(1px, 1px);
  box-shadow: var(--shadow-strong);
}

.shell-hero__primary-cta:active {
  transform: translate(1px, 2px);
  box-shadow: none;
}

.shell-hero__secondary-cta {
  border: none;
  background: transparent;
  padding: 0;
  font-family: var(--font-family-compact-sans);
  font-size: 0.8rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-text-muted);
  text-decoration: underline;
  cursor: pointer;
}

.shell-hero-preview {
  position: relative;
  min-height: var(--shell-hero-preview-min-height);
}

.hero-window {
  position: absolute;
  max-width: var(--shell-hero-window-max-width);
}

.hero-window--primary {
  top: 0;
  right: 0;
  transform: translate(var(--shell-hero-window-primary-translate-x), 0);
  box-shadow: var(--shadow-soft);
}

.hero-window--ghost {
  bottom: 0;
  left: 0;
  transform: translate(-10%, 10%);
  opacity: 0.7;
  filter: blur(1px);
}

.hero-window__summary {
  margin: 0 0 var(--space-2);
  font-size: 0.9rem;
  color: var(--color-text-muted);
}

.hero-window__points {
  margin: 0 0 var(--space-3);
  padding-left: 1.2rem;
  font-size: 0.85rem;
}

.hero-window__cta {
  display: inline-flex;
  align-items: center;
  font-family: var(--font-family-compact-sans);
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-text-muted);
  text-decoration: none;
}

.hero-window__hint {
  margin: 0;
  font-size: 0.85rem;
  color: var(--color-text-muted);
}

.shell-modes__preview {
  position: relative;
}

.hero-character {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  display: flex;
  align-items: stretch;
  justify-content: flex-end;
  padding-right: var(--shell-hero-character-padding-right);
  z-index: 2;
  transform: translateX(var(--shell-hero-character-offset-x));
}

.hero-character img {
  display: block;
  height: var(--shell-hero-character-height);
  width: auto;
  object-fit: cover;
  filter: drop-shadow(var(--shell-hero-character-shadow));
  -webkit-mask-image: linear-gradient(
    90deg,
    rgba(0, 0, 0, 0) 0%,
    rgba(0, 0, 0, 0.45) var(--shell-hero-character-mask-soft-start),
    rgba(0, 0, 0, 0.9) var(--shell-hero-character-mask-hard-start),
    rgba(0, 0, 0, 0.9) var(--shell-hero-character-mask-hard-end),
    rgba(0, 0, 0, 0) 100%
  );
  mask-image: linear-gradient(
    90deg,
    rgba(0, 0, 0, 0) 0%,
    rgba(0, 0, 0, 0.45) var(--shell-hero-character-mask-soft-start),
    rgba(0, 0, 0, 0.9) var(--shell-hero-character-mask-hard-start),
    rgba(0, 0, 0, 0.9) var(--shell-hero-character-mask-hard-end),
    rgba(0, 0, 0, 0) 100%
  );
}

:global(html.shell-no-scroll),
:global(body.shell-no-scroll) {
  overflow: hidden;
}

.maple-fall-layer {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  z-index: 1;
}

.maple-leaf {
  position: absolute;
  top: -15vh;
  left: 0;
  font-size: var(--leaf-size, 24px);
  line-height: 1;
  opacity: 0;
  color: transparent;
  background: linear-gradient(180deg, #ffd9b5 0%, #ff9f73 45%, #ff6b6b 100%);
  -webkit-background-clip: text;
  background-clip: text;
  animation:
    maple-fall var(--fall-duration, 12s) linear infinite,
    maple-shimmer calc(var(--fall-duration, 12s) * 0.7) ease-in-out infinite;
  animation-delay: var(--fall-delay, 0s);
  filter: drop-shadow(0 4px 10px rgba(255, 119, 119, 0.25));
  will-change: transform, opacity;
}

@keyframes maple-fall {
  0% {
    opacity: 0;
    transform: translate3d(var(--start-x, 0), -10vh, 0) rotate(0deg) scale(0.9);
  }
  10% {
    opacity: 0.9;
  }
  100% {
    opacity: 0;
    transform: translate3d(var(--end-x, 0), 110vh, 0)
      rotate(calc(var(--spin-direction, 1) * 1.25turn))
      scale(1.05);
  }
}

@keyframes maple-shimmer {
  0%,
  100% {
    filter: drop-shadow(0 3px 6px rgba(255, 153, 128, 0.2));
  }
  50% {
    filter: drop-shadow(0 6px 14px rgba(255, 111, 97, 0.35));
  }
}

.shell-modes__controls {
  margin-top: var(--space-3);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-3);
}

.nav-button {
  width: 28px;
  height: 28px;
  border-radius: 999px;
  border: 1px solid rgba(0, 0, 0, 0.12);
  background: rgba(255, 253, 247, 0.95);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(90, 64, 44, 0.28);
  transition:
    transform 0.18s ease-out,
    box-shadow 0.18s ease-out,
    background-color 0.18s ease-out;
}

.nav-indicator {
  font-size: 0.75rem;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  font-family: var(--font-family-compact-sans);
  color: var(--color-text-subtle);
}

.nav-icon {
  display: inline-block;
  font-size: 0.85rem;
  line-height: 1;
  color: var(--color-text-main);
  transition: transform 0.28s ease, color 0.18s ease;
}

.nav-button:hover .nav-icon--left {
  transform: translateX(-1px);
}

.nav-button:hover .nav-icon--right {
  transform: translateX(1px);
}

.nav-button:hover {
  transform: translateY(-1px);
  box-shadow: 0 6px 16px rgba(90, 64, 44, 0.32);
  background: #fffdfb;
}

.nav-button:active {
  transform: translateY(0);
  box-shadow: 0 2px 8px rgba(90, 64, 44, 0.3);
}

.mode-card h2 {
  margin: 0;
  font-size: 1.2rem;
  font-family: var(--font-family-heading);
}

.mode-card__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-2);
  padding-bottom: var(--space-2);
  margin-bottom: var(--space-2);
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}

.mode-card__summary {
  margin: 0 0 var(--space-2);
  color: var(--color-text-muted);
  font-size: 0.9rem;
}

.mode-card__points {
  margin: 0 0 var(--space-3);
  padding-left: 1.2rem;
  color: var(--color-text-strong);
  font-size: 0.9rem;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.mode-card__cta-link {
  margin-top: auto;
  text-decoration: none;
}

.mode-card__cta {
  font-weight: 600;
  letter-spacing: 0.14em;
  font-family: var(--font-family-compact-sans);
  text-transform: uppercase;
  font-size: 0.78rem;
  color: var(--color-text-subtle);
}

.mode-card {
  position: relative;
  max-width: 420px;
  border-radius: 12px;
  border-width: 1px;
  border-color: rgba(80, 60, 42, 0.22);
  box-shadow: 0 8px 18px rgba(80, 60, 42, 0.26);
  background:
    linear-gradient(
      180deg,
      var(--color-bg-page) 0%,
      var(--color-bg-alt) 42%,
      var(--color-bg-section) 100%
    ),
    repeating-linear-gradient(
      135deg,
      rgba(255, 255, 255, 0.14) 0px,
      rgba(255, 255, 255, 0.14) 1px,
      rgba(0, 0, 0, 0.03) 1px,
      rgba(0, 0, 0, 0.03) 2px
    );
  background-blend-mode: soft-light, normal;
  animation: mode-card-enter 0.32s ease-out;
}

.mode-card::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  border: 1px solid rgba(255, 255, 255, 0.7);
  opacity: 0.9;
  pointer-events: none;
}

.mode-card::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.35), transparent 38%, transparent 100%);
  mix-blend-mode: soft-light;
  pointer-events: none;
}

@keyframes mode-card-enter {
  0% {
    opacity: 0;
    transform: translateY(10px) scale(0.96);
    box-shadow: 0 4px 12px rgba(90, 64, 44, 0.2);
  }
  100% {
    opacity: 1;
    transform: translateY(0) scale(1);
    box-shadow: 0 14px 32px rgba(90, 64, 44, 0.4);
  }
}

.mode-summary__word {
  display: inline-block;
  filter: blur(10px);
  opacity: 0;
  transform: translateY(5px);
  animation: word-in 0.2s ease-in-out forwards;
  animation-delay: var(--delay, 0s);
}

@keyframes word-in {
  to {
    filter: blur(0);
    opacity: 1;
    transform: translateY(0);
  }
}

.shell-all-modes {
  padding-block: var(--section-padding-vertical-md);
}

.shell-all-modes-inner {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.shell-all-modes__header {
  max-width: 32rem;
}

.shell-all-modes__eyebrow {
  margin: 0 0 var(--space-1);
  font-size: var(--font-size-caption);
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: var(--color-text-subtle);
}

.shell-all-modes__title {
  margin: 0;
  font-family: var(--font-family-display-serif);
  font-size: var(--font-size-heading-sm);
}

.shell-all-modes__track {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: var(--space-4);
}

.shell-all-modes__card {
  min-width: 0;
}

.modes-all-enter-active,
.modes-all-leave-active {
  transition: opacity 220ms ease-out, transform 220ms ease-out;
}

.modes-all-enter-from,
.modes-all-leave-to {
  opacity: 0;
  transform: translateY(8px);
}

.mode-slide-enter-active,
.mode-slide-leave-active {
  transition: all 0.3s ease;
}

.mode-slide-enter-from {
  opacity: 0;
  transform: translateY(12px) scale(0.98);
}

.mode-slide-leave-to {
  opacity: 0;
  transform: translateY(-12px) scale(0.98);
}

.visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

@media (max-width: 768px) {
  .shell-hero-section {
    min-height: auto;
  }

  .shell-hero-inner {
    padding-block: var(--space-6);
  }

  .shell-hero-grid {
    grid-template-columns: 1fr;
  }

  .shell-brand {
    justify-content: center;
  }

  .hero-character {
    display: none;
  }
}

@media (max-width: 640px) {
  .shell-hero__title {
    font-size: var(--font-size-heading-md);
  }
}
</style>
