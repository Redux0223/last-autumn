<script setup>
import { computed } from 'vue'
import UiBadge from '@/shared/ui/UiBadge.vue'
import UiPanel from '@/shared/ui/UiPanel.vue'
import { useMakerStore } from '../store/useMakerStore'

const maker = useMakerStore()
const personas = computed(() =>
  maker.savedPersonas.map((item) => ({
    ...item,
    name: maker.personas.find((p) => p.id === item.personaId)?.name || null
  }))
)
</script>

<template>
  <UiPanel class="shelf" padding="lg">
    <header>
      <h2>我的存档架</h2>
      <p>你保存的配置可在此复盘查看</p>
    </header>
    <div v-if="!personas.length" class="empty">尚未保存任何角色。</div>
    <ul v-else class="list">
      <li v-for="persona in personas" :key="persona.id" class="item">
        <img :src="persona.avatar" alt="avatar" />
        <div>
          <p class="summary">{{ persona.name ? `${persona.name} · ${persona.summary}` : persona.summary }}</p>
          <small>{{ new Date(persona.savedAt).toLocaleString() }}</small>
        </div>
        <UiBadge tone="maker" size="sm">Slot</UiBadge>
      </li>
    </ul>
  </UiPanel>
</template>

<style scoped>
.shelf {
  display: grid;
  gap: var(--space-3);
}

.shelf header h2 {
  margin: 0 0 6px;
}

.shelf header p {
  margin: 0;
  color: var(--color-text-muted);
  font-size: 0.9rem;
}

.empty {
  padding: var(--space-3);
  border: 1px dashed var(--color-border-subtle);
  color: var(--color-text-subtle);
  text-align: center;
}

.list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: var(--space-3);
}

.item {
  display: grid;
  grid-template-columns: 64px 1fr auto;
  gap: var(--space-3);
  align-items: center;
  padding: var(--space-3);
  border: 1px solid var(--color-border-subtle);
  border-radius: 4px;
  background: var(--color-bg-elevated);
}

.item img {
  width: 64px;
  height: 64px;
  border-radius: 4px;
  object-fit: cover;
}

.summary {
  margin: 0 0 6px;
  color: var(--color-text-strong);
  font-weight: 600;
}

small {
  color: var(--color-text-muted);
}
</style>
