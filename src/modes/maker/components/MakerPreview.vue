<script setup>
import { computed, watch } from 'vue'
import UiBadge from '@/shared/ui/UiBadge.vue'
import UiPanel from '@/shared/ui/UiPanel.vue'
import { useMakerStore } from '../store/useMakerStore'

const maker = useMakerStore()

const avatarSrc = computed(() => maker.currentAvatarSrc)
const summary = computed(() => maker.personaSummary)
const persona = computed(() => maker.matchedPersona)
const appearanceMap = computed(() =>
  Object.fromEntries(maker.appearanceOptions.map((opt) => [opt.id, opt.label ?? opt.id]))
)
const personalityMap = computed(() =>
  Object.fromEntries(maker.personalityOptions.map((opt) => [opt.id, opt.label ?? opt.id]))
)
const appearanceLabels = computed(() =>
  maker.selectedTraits.appearance.map((id) => appearanceMap.value[id] || id)
)
const personalityLabels = computed(() =>
  maker.selectedTraits.personality.map((id) => personalityMap.value[id] || id)
)

watch(
  () => maker.selectedTraits,
  () => maker.clearStatus(),
  { deep: true }
)
</script>

<template>
  <UiPanel class="preview" padding="lg">
    <div class="preview__avatar">
      <img v-if="avatarSrc" :src="avatarSrc" alt="Avatar preview" />
      <div v-else class="avatar-fallback">等待你的设定</div>
    </div>
    <div class="preview__info">
      <h2 v-if="persona">{{ persona.name }}</h2>
      <h2 v-else>角色概要</h2>
      <p class="summary">{{ summary }}</p>
      <div class="badge-group">
        <UiBadge v-for="label in appearanceLabels" :key="`appearance-${label}`" tone="maker" size="sm">
          {{ label }}
        </UiBadge>
        <UiBadge v-for="label in personalityLabels" :key="`persona-${label}`" tone="story" size="sm">
          {{ label }}
        </UiBadge>
      </div>
    </div>
  </UiPanel>
</template>

<style scoped>
.preview {
  display: grid;
  grid-template-columns: minmax(220px, 320px) 1fr;
  gap: var(--space-4);
}

.preview__avatar {
  position: relative;
  border-radius: 4px;
  overflow: hidden;
  background: var(--color-bg-muted);
  border: 1px solid var(--color-border-subtle);
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 220px;
}

.preview__avatar img {
  width: 100%;
  height: auto;
  display: block;
}

.avatar-fallback {
  padding: 40px 20px;
  color: var(--color-text-muted);
  text-align: center;
}

.preview__info h2 {
  margin: 0 0 12px;
  font-family: var(--font-family-heading);
}

.summary {
  margin: 0 0 var(--space-3);
  color: var(--color-text-muted);
}

.badge-group {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

@media (max-width: 900px) {
  .preview {
    grid-template-columns: 1fr;
  }
}
</style>
