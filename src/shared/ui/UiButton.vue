<template>
  <component
    :is="componentTag"
    class="ui-button"
    :class="classes"
    :type="isNativeButton ? type : undefined"
    :aria-pressed="ariaPressed"
    v-bind="$attrs"
  >
    <slot />
  </component>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  as: {
    type: [String, Object],
    default: 'button',
  },
  variant: {
    type: String,
    default: 'primary',
  },
  size: {
    type: String,
    default: 'md',
  },
  block: {
    type: Boolean,
    default: false,
  },
  type: {
    type: String,
    default: 'button',
  },
  pressed: {
    type: Boolean,
    default: false,
  },
})

const componentTag = computed(() => props.as || 'button')
const isNativeButton = computed(() => componentTag.value === 'button')

const classes = computed(() => [
  props.variant ? `ui-button--${props.variant}` : '',
  props.size ? `ui-button--${props.size}` : '',
  props.block && 'ui-button--block',
])

const ariaPressed = computed(() => (props.pressed ? 'true' : undefined))
</script>

<style scoped>
.ui-button {
  --btn-border: var(--button-border);
  --btn-bg-top: #fff5d3;
  --btn-bg-bottom: #e9cf9e;
  --btn-color: #2c2012;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-1);
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: none;
  border: var(--window-border-thickness) solid var(--btn-border);
  background: linear-gradient(180deg, var(--btn-bg-top), var(--btn-bg-bottom));
  color: var(--btn-color);
  box-shadow: 0 2px 0 var(--btn-border), inset 0 0 0 1px rgba(255, 255, 255, 0.35);
  border-radius: 2px;
  cursor: pointer;
  transition: transform 0.12s ease, box-shadow 0.12s ease, background 0.12s ease;
  text-decoration: none;
  min-height: 40px;
}

.ui-button--sm {
  min-height: 32px;
  padding: 0 var(--space-3);
  font-size: 0.9rem;
}

.ui-button--md {
  min-height: 40px;
  padding: 0 var(--space-4);
  font-size: 1rem;
}

.ui-button--lg {
  min-height: 48px;
  padding: 0 var(--space-5);
  font-size: 1.05rem;
}

.ui-button--block {
  width: 100%;
}

.ui-button--ghost {
  --btn-bg-top: var(--color-bg-panel);
  --btn-bg-bottom: var(--color-bg-muted);
  --btn-color: var(--color-text-strong);
  --btn-border: var(--color-border-strong);
}

.ui-button--subtle {
  --btn-bg-top: #f7f0e4;
  --btn-bg-bottom: #ede2d1;
  --btn-color: var(--color-text-strong);
  --btn-border: var(--color-border-subtle);
}

.ui-button--danger {
  --btn-bg-top: #fbe1dc;
  --btn-bg-bottom: #e8a29a;
  --btn-color: #4c1f1f;
  --btn-border: #a65a55;
}

.ui-button:disabled,
.ui-button[aria-disabled='true'] {
  opacity: 0.45;
  cursor: not-allowed;
  box-shadow: none;
}

.ui-button[aria-pressed='true'] {
  filter: brightness(0.95);
}

.ui-button:not(:disabled):active {
  transform: translateY(1px);
  box-shadow: 0 1px 0 var(--btn-border) inset;
}

.ui-button:not(:disabled):hover {
  box-shadow: 0 3px 0 var(--btn-border), inset 0 0 0 1px rgba(255, 255, 255, 0.4);
}
</style>
