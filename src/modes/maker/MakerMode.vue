<template>
  <main class="maker-page">
    <UiWindow class="maker-head" padding="lg">
      <div class="maker-head__row">
        <RouterLink class="back" to="/">← 返回模式选择</RouterLink>
        <div>
          <p class="text-eyebrow">Persona Forge</p>
          <h1 class="maker-title">角色工坊</h1>
        </div>
        <UiButton type="button" @click="savePersona">保存当前角色</UiButton>
      </div>
    </UiWindow>

    <section class="maker-grid">
      <div class="column">
        <TraitSelector />
        <MakerPersonaShelf />
      </div>
      <div class="column">
        <MakerPreview />
        <MakerChat />
      </div>
    </section>
  </main>
</template>

<script setup>
import MakerChat from './components/MakerChat.vue'
import MakerPersonaShelf from './components/MakerPersonaShelf.vue'
import MakerPreview from './components/MakerPreview.vue'
import TraitSelector from './components/TraitSelector.vue'
import { useMakerStore } from './store/useMakerStore'
import UiButton from '@/shared/ui/UiButton.vue'
import UiWindow from '@/shared/ui/UiWindow.vue'

const maker = useMakerStore()

const savePersona = () => {
  maker.savePersona()
}
</script>

<style scoped>
.maker-page {
  min-height: 100vh;
  padding: clamp(1.5rem, 4vw, 3.5rem) clamp(1rem, 4vw, 3rem) 4rem;
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.maker-head__row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--space-3);
  flex-wrap: wrap;
}

.maker-title {
  margin: 4px 0 0;
  font-size: clamp(1.6rem, 4vw, 2.6rem);
  font-family: var(--font-family-heading);
}

.back {
  text-decoration: none;
  color: var(--color-text-muted);
  letter-spacing: 0.16em;
}

.maker-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: var(--space-4);
}

.column {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

@media (max-width: 720px) {
  .maker-head__row {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
