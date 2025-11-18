<script setup>
import UiButton from '@/shared/ui/UiButton.vue'
import UiCard from '@/shared/ui/UiCard.vue'
import UiPanel from '@/shared/ui/UiPanel.vue'

const props = defineProps({
  worlds: {
    type: Array,
    default: () => [],
  },
  currentWorldId: {
    type: String,
    default: null,
  },
})

const emit = defineEmits(['select', 'refresh-world', 'refresh-all'])

const onSelect = (worldId) => emit('select', worldId)
const refreshCurrent = () => emit('refresh-world')
const refreshAll = () => emit('refresh-all')
</script>

<template>
  <UiPanel class="world-selector" padding="lg">
    <header>
      <div>
        <h2>世界档案</h2>
        <p>点击切换世界，刷新可带来新的 NPC 事件</p>
      </div>
      <div class="actions">
        <UiButton size="sm" variant="ghost" type="button" @click="refreshCurrent">刷新当前</UiButton>
        <UiButton size="sm" type="button" @click="refreshAll">全部刷新</UiButton>
      </div>
    </header>
    <div class="world-list">
      <UiCard
        v-for="world in worlds"
        :key="world.id"
        as="article"
        class="world-card"
        padding="md"
        interactive
        :class="{ active: world.id === currentWorldId }"
        @click="onSelect(world.id)"
      >
        <img :src="world.previewImage" :alt="world.name" />
        <div>
          <h3>{{ world.name }}</h3>
          <p>{{ world.theme }}</p>
          <small>{{ world.npcCount }} 位 NPC</small>
        </div>
      </UiCard>
    </div>
  </UiPanel>
</template>

<style scoped>
.world-selector {
  display: grid;
  gap: var(--space-4);
}

header {
  display: flex;
  justify-content: space-between;
  gap: var(--space-3);
  flex-wrap: wrap;
  align-items: center;
}

header h2 {
  margin: 0 0 6px;
}

header p {
  margin: 0;
  color: var(--color-text-muted);
  font-size: 0.9rem;
}

.actions {
  display: flex;
  gap: var(--space-2);
}

.world-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: var(--space-3);
}

.world-card {
  display: grid;
  grid-template-columns: 96px 1fr;
  gap: var(--space-3);
  align-items: center;
}

.world-card img {
  width: 96px;
  height: 80px;
  object-fit: cover;
  border-radius: 4px;
  border: 1px solid var(--color-border-subtle);
}

.world-card.active {
  border-color: var(--color-mode-explorer);
  box-shadow: 0 0 0 2px rgba(147, 178, 153, 0.3);
}

.world-card h3 {
  margin: 0 0 6px;
  font-size: 1.1rem;
}

.world-card p {
  margin: 0 0 6px;
  color: var(--color-text-muted);
}

small {
  color: var(--color-text-subtle);
}
</style>
