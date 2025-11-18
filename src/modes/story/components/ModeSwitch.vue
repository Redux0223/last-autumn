<template>
  <div class="mode-switch">
    <button
      type="button"
      class="mode-switch__btn"
      :class="{ active: mode === 'PLAYER' }"
      @click="emit('change', 'PLAYER')"
    >
      模式 1
    </button>
    <button
      type="button"
      class="mode-switch__btn"
      :class="{ active: mode === 'AUTO' }"
      @click="emit('change', 'AUTO')"
    >
      模式 2
    </button>
  </div>
</template>

<script setup>
defineProps({
  mode: {
    type: String,
    default: 'PLAYER',
  },
})

const emit = defineEmits(['change'])
</script>

<style scoped>
.mode-switch {
  display: inline-flex;
  padding: 6px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.07);
  gap: 6px;
}

.mode-switch__btn {
  border: none;
  padding: 8px 18px;
  border-radius: 999px;
  background: transparent;
  color: rgba(255, 255, 255, 0.7);
  cursor: pointer;
  font-weight: 600;
  transition: background 0.2s ease, color 0.2s ease;
}

.mode-switch__btn.active {
  background: linear-gradient(120deg, #ffb0ff, #8f7bff);
  color: #1a0f2c;
}
</style>
