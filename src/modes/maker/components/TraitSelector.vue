<script setup>
import { computed, ref, watch } from 'vue'
import UiPanel from '@/shared/ui/UiPanel.vue'
import { useMakerStore } from '../store/useMakerStore'

const maker = useMakerStore()

const appearanceLimit = 2
const personalityLimit = 3
const appearanceOptions = computed(() => maker.appearanceOptions)
const personalityOptions = computed(() => maker.personalityOptions)
const customText = ref(maker.selectedTraits.customText)

const toggleAppearance = (id) => {
  maker.toggleAppearance(id)
  customText.value = maker.selectedTraits.customText
}

const togglePersonality = (id) => {
  maker.togglePersonality(id)
}

watch(
  () => maker.selectedTraits.customText,
  (value) => {
    if (customText.value !== value) {
      customText.value = value
    }
  }
)

watch(
  customText,
  (value) => {
    maker.setCustomText(value)
  }
)

const isAppearanceChecked = (id) => maker.selectedTraits.appearance.includes(id)
const isPersonalityChecked = (id) => maker.selectedTraits.personality.includes(id)
</script>

<template>
  <UiPanel class="selector" padding="lg">
    <header>
      <h2>特征选择</h2>
      <p>外形至多 {{ appearanceLimit }} 项 · 性格至多 {{ personalityLimit }} 项</p>
    </header>
    <div class="selector__group">
      <h3>外形标签</h3>
      <div class="chips">
        <button
          v-for="option in appearanceOptions"
          :key="option.id"
          :class="['chip', { active: isAppearanceChecked(option.id) }]"
          type="button"
          @click="toggleAppearance(option.id)"
        >
          <span class="chip__label">{{ option.label }}</span>
          <span class="chip__desc">{{ option.description }}</span>
        </button>
      </div>
    </div>

    <div class="selector__group">
      <h3>性格标签</h3>
      <div class="chips">
        <button
          v-for="option in personalityOptions"
          :key="option.id"
          :class="['chip', { active: isPersonalityChecked(option.id) }]"
          type="button"
          @click="togglePersonality(option.id)"
        >
          <span class="chip__label">{{ option.label }}</span>
          <span class="chip__desc">{{ option.tone }}</span>
        </button>
      </div>
    </div>

    <div class="selector__group">
      <h3>自定义描述</h3>
      <textarea
        v-model="customText"
        class="custom-input"
        placeholder="补充你的秘密设定，120 字以内"
        maxlength="120"
      ></textarea>
    </div>

    <p v-if="maker.statusMessage" :class="['status', `status--${maker.statusTone}`]" role="alert">{{ maker.statusMessage }}</p>
  </UiPanel>
</template>

<style scoped>
.selector {
  display: grid;
  gap: var(--space-4);
}

header h2 {
  margin: 0 0 6px;
  font-size: var(--font-size-title);
}

header p {
  margin: 0;
  color: var(--color-text-muted);
  font-size: 0.9rem;
}

.selector__group h3 {
  margin: 0 0 var(--space-2);
  font-size: 1rem;
  color: var(--color-text-strong);
}

.chips {
  display: grid;
  gap: var(--space-2);
}

.chip {
  text-align: left;
  padding: var(--space-3);
  border-radius: 4px;
  border: 1px solid var(--color-border-subtle);
  background: var(--color-bg-elevated);
  color: var(--color-text-strong);
  display: grid;
  gap: 4px;
  transition: box-shadow 0.15s ease, border 0.15s ease;
}

.chip.active {
  border-color: var(--color-mode-maker);
  box-shadow: 0 0 0 2px rgba(211, 160, 175, 0.25);
}

.chip__label {
  font-weight: 600;
}

.chip__desc {
  font-size: 0.85rem;
  color: var(--color-text-muted);
}

.custom-input {
  width: 100%;
  min-height: 96px;
  padding: var(--space-3);
  border-radius: 4px;
  border: 1px solid var(--color-border-subtle);
  background: var(--color-bg-elevated);
  color: var(--color-text-strong);
  resize: vertical;
}

.custom-input:focus {
  outline: 2px solid var(--color-border-strong);
}

.status {
  margin: 0;
  padding: var(--space-2) var(--space-3);
  border-radius: 4px;
  font-size: 0.9rem;
}

.status--warning {
  border: 1px solid var(--color-status-warning);
  background: rgba(196, 135, 55, 0.12);
  color: var(--color-status-warning);
}

.status--success {
  border: 1px solid var(--color-status-success);
  background: rgba(79, 139, 113, 0.12);
  color: var(--color-status-success);
}
</style>
