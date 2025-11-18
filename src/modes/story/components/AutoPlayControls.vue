<template>
  <div class="auto-controls">
    <UiButton
      class="auto-controls__toggle"
      size="sm"
      variant="ghost"
      :pressed="isPlaying"
      type="button"
      @click="emit('toggle')"
    >
      <span v-if="isPlaying">暂停</span>
      <span v-else>播放</span>
    </UiButton>
    <div class="auto-controls__divider"></div>
    <label class="auto-controls__speed">
      <span>速度</span>
      <select :value="interval" @change="onSpeedChange">
        <option v-for="option in options" :key="option.value" :value="option.value">
          {{ option.label }}
        </option>
      </select>
    </label>
  </div>
</template>

<script setup>
import UiButton from '@/shared/ui/UiButton.vue'

const props = defineProps({
  isPlaying: {
    type: Boolean,
    default: false,
  },
  interval: {
    type: Number,
    default: 2800,
  },
})

const emit = defineEmits(['toggle', 'update:interval'])

const options = [
  { value: 3600, label: '较慢' },
  { value: 2600, label: '标准' },
  { value: 1800, label: '较快' },
]

const onSpeedChange = (event) => {
  const value = Number(event.target.value)
  emit('update:interval', value)
}
</script>

<style scoped>
.auto-controls {
  display: inline-flex;
  align-items: center;
  gap: var(--space-3);
  padding: var(--space-2) var(--space-3);
  background: var(--color-bg-elevated);
  border: var(--window-border-thickness) solid var(--color-border-strong);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.3);
  border-radius: 2px;
}

.auto-controls__divider {
  width: 1px;
  height: 24px;
  background: var(--color-border-subtle);
}

.auto-controls__speed {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  font-size: 0.85rem;
  letter-spacing: 0.06em;
}

select {
  background: var(--color-bg-muted);
  border: 1px solid var(--color-border-strong);
  border-radius: 2px;
  padding: 4px 12px;
  font-size: 0.9rem;
  color: var(--color-text-strong);
}

select:focus {
  outline: none;
  box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.08);
}
</style>
