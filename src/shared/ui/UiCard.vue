<template>
  <component :is="componentTag" class="ui-card" :class="classes" v-bind="$attrs">
    <slot />
  </component>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  as: {
    type: [String, Object],
    default: 'div',
  },
  accent: {
    type: String,
    default: '',
  },
  interactive: {
    type: Boolean,
    default: false,
  },
  padding: {
    type: String,
    default: 'lg',
  },
})

const componentTag = computed(() => props.as || 'div')

const classes = computed(() => [
  props.accent ? `ui-card--accent-${props.accent}` : '',
  props.interactive && 'ui-card--interactive',
  props.padding ? `ui-card--pad-${props.padding}` : '',
])
</script>

<style scoped>
.ui-card {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  background: var(--color-bg-panel);
  border: var(--window-border-thickness) solid var(--color-border-strong);
  box-shadow: 0 0 0 1px var(--color-border-subtle), var(--color-shadow-soft);
  color: inherit;
  text-decoration: none;
  border-radius: 2px;
  min-height: 100px;
}

.ui-card--pad-sm {
  padding: var(--space-3);
}

.ui-card--pad-md {
  padding: var(--space-4);
}

.ui-card--pad-lg {
  padding: var(--space-5);
}

.ui-card--interactive {
  transition: transform 0.12s ease, box-shadow 0.12s ease, border-color 0.12s ease;
}

.ui-card--interactive:hover {
  transform: translateY(-3px);
  border-color: var(--color-border-strong);
  box-shadow: 0 8px 20px rgba(76, 72, 60, 0.3);
}

.ui-card--interactive:active {
  transform: translateY(0);
}

.ui-card--accent-story {
  background: linear-gradient(180deg, rgba(142, 164, 190, 0.32), transparent), var(--color-bg-panel);
}

.ui-card--accent-gacha {
  background: linear-gradient(180deg, rgba(193, 160, 122, 0.32), transparent), var(--color-bg-panel);
}

.ui-card--accent-maker {
  background: linear-gradient(180deg, rgba(211, 160, 175, 0.3), transparent), var(--color-bg-panel);
}

.ui-card--accent-explorer {
  background: linear-gradient(180deg, rgba(147, 178, 153, 0.3), transparent), var(--color-bg-panel);
}
</style>
