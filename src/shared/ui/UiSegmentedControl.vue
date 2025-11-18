<template>
  <div class="ui-segmented" role="group" :aria-label="label">
    <button
      v-for="option in options"
      :key="option.value"
      type="button"
      class="ui-segmented__btn"
      :class="{ 'is-active': option.value === modelValue }"
      :disabled="disabled"
      @click="select(option.value)"
    >
      {{ option.label }}
    </button>
  </div>
</template>

<script setup>
const props = defineProps({
  modelValue: {
    type: [String, Number],
    default: '',
  },
  options: {
    type: Array,
    required: true,
  },
  disabled: {
    type: Boolean,
    default: false,
  },
  label: {
    type: String,
    default: 'Segmented control',
  },
})

const emit = defineEmits(['update:modelValue'])

function select(value) {
  if (props.disabled || value === props.modelValue) return
  emit('update:modelValue', value)
}
</script>

<style scoped>
.ui-segmented {
  display: inline-flex;
  border: var(--window-border-thickness) solid var(--color-border-strong);
  background: var(--color-bg-panel);
  box-shadow: 0 0 0 1px var(--color-border-subtle);
  border-radius: 2px;
  overflow: hidden;
}

.ui-segmented__btn {
  background: transparent;
  color: var(--color-text-strong);
  border: none;
  padding: var(--space-2) var(--space-4);
  font-weight: 600;
  cursor: pointer;
  letter-spacing: 0.05em;
  text-transform: none;
  font-size: 0.95rem;
  border-right: 1px solid var(--color-border-subtle);
  transition: background 0.12s ease, color 0.12s ease;
}

.ui-segmented__btn:last-child {
  border-right: none;
}

.ui-segmented__btn.is-active {
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.75), rgba(240, 218, 174, 0.9));
  color: #2e2619;
}

.ui-segmented__btn:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
</style>
