<script setup>
import UiBadge from '@/shared/ui/UiBadge.vue'
import UiButton from '@/shared/ui/UiButton.vue'
import UiCard from '@/shared/ui/UiCard.vue'
import UiPanel from '@/shared/ui/UiPanel.vue'

const props = defineProps({
  npcs: {
    type: Array,
    default: () => [],
  },
})

const emit = defineEmits(['train', 'open-chat'])

const train = (npcId) => emit('train', npcId)
const openChat = (npcId) => emit('open-chat', npcId)
</script>

<template>
  <UiPanel class="npc-grid" padding="lg">
    <header>
      <h2>NPC 队列</h2>
      <p>追踪羁绊、训练状态，与他们保持私聊</p>
    </header>
    <div class="grid">
      <UiCard v-for="npc in npcs" :key="npc.id" class="card" padding="md">
        <img :src="npc.portrait" :alt="npc.name" />
        <div class="info">
          <h3>{{ npc.name }}</h3>
          <p class="archetype">{{ npc.archetype }}</p>
          <p class="traits">{{ npc.baseTraits.join(' / ') }}</p>
          <div class="affection">
            <span>亲密度</span>
            <progress :value="npc.state.affection" max="100"></progress>
            <span class="value">{{ npc.state.affection }}</span>
          </div>
          <div class="state-tags">
            <UiBadge
              v-for="tag in npc.state.traitsUnlocked"
              :key="tag"
              tone="explorer"
              size="sm"
            >
              {{ tag }}
            </UiBadge>
          </div>
          <div class="actions">
            <UiButton size="sm" type="button" @click="train(npc.id)">训练</UiButton>
            <UiButton size="sm" variant="ghost" type="button" @click="openChat(npc.id)">私聊</UiButton>
          </div>
        </div>
      </UiCard>
    </div>
  </UiPanel>
</template>

<style scoped>
.npc-grid {
  display: grid;
  gap: var(--space-3);
}

header h2 {
  margin: 0 0 6px;
}

header p {
  margin: 0;
  color: var(--color-text-muted);
  font-size: 0.9rem;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: var(--space-3);
}

.card {
  display: grid;
  grid-template-columns: 120px 1fr;
  gap: var(--space-3);
  align-items: center;
}

.card img {
  width: 120px;
  height: 120px;
  object-fit: cover;
  border-radius: 4px;
  border: 1px solid var(--color-border-subtle);
}

.info h3 {
  margin: 0 0 6px;
  font-size: 1.1rem;
}

.archetype {
  margin: 0 0 8px;
  color: var(--color-text-muted);
}

.traits {
  margin: 0 0 var(--space-2);
  color: var(--color-text-muted);
  font-size: 0.9rem;
}

.affection {
  display: grid;
  grid-template-columns: auto 1fr auto;
  gap: var(--space-2);
  align-items: center;
  font-size: 0.85rem;
}

progress {
  width: 100%;
  height: 8px;
  border-radius: 999px;
  appearance: none;
  background: var(--color-border-subtle);
}

progress::-webkit-progress-bar {
  background: var(--color-border-subtle);
  border-radius: 999px;
}

progress::-webkit-progress-value {
  background: linear-gradient(120deg, var(--color-mode-explorer), var(--color-mode-story));
  border-radius: 999px;
}

.value {
  font-weight: 600;
  color: var(--color-text-strong);
}

.state-tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-1);
  margin: var(--space-2) 0;
}

.actions {
  display: flex;
  gap: var(--space-2);
  flex-wrap: wrap;
}

@media (max-width: 720px) {
  .card {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .actions {
    justify-content: center;
  }
}
</style>
