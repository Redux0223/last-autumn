<template>
  <component :is="componentTag" class="ui-panel" :class="classes" v-bind="$attrs">
    <slot />
  </component>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  as: {
    type: [String, Object],
    default: 'section',
  },
  padding: {
    type: String,
    default: 'md',
  },
  tone: {
    type: String,
    default: 'default',
  },
})

const componentTag = computed(() => props.as || 'section')

const classes = computed(() => [
  props.padding ? `ui-panel--pad-${props.padding}` : '',
  props.tone && props.tone !== 'default' ? `ui-panel--${props.tone}` : '',
])
</script>

<style scoped>
.ui-panel {
  background: var(--color-bg-elevated);
  border: 1px solid var(--color-border-subtle);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.4);
  border-radius: 2px;
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
}

.ui-panel--pad-sm {
  padding: var(--space-3);
}

.ui-panel--pad-md {
  padding: var(--space-4);
}

.ui-panel--pad-lg {
  padding: var(--space-5);
}

.ui-panel--muted {
  background: var(--color-bg-muted);
}

.ui-panel--tinted {
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.65), rgba(255, 255, 255, 0.1)), var(--color-bg-panel);
}
</style>
