<template>
  <span class="ui-badge" :class="classes">
    <slot />
  </span>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  tone: {
    type: String,
    default: 'neutral',
  },
  size: {
    type: String,
    default: 'md',
  },
})

const classes = computed(() => [
  props.tone ? `ui-badge--${props.tone}` : '',
  props.size ? `ui-badge--${props.size}` : '',
])
</script>

<style scoped>
.ui-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 1px solid var(--color-border-strong);
  background: var(--color-bg-muted);
  color: var(--color-text-strong);
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.ui-badge--sm {
  font-size: 0.7rem;
  padding: 1px var(--space-2);
}

.ui-badge--md {
  font-size: 0.8rem;
  padding: 2px var(--space-3);
}

.ui-badge--neutral {
  border-color: var(--color-border-strong);
}

.ui-badge--story {
  background: rgba(142, 164, 190, 0.2);
  border-color: rgba(142, 164, 190, 0.7);
}

.ui-badge--gacha {
  background: rgba(193, 160, 122, 0.2);
  border-color: rgba(193, 160, 122, 0.7);
}

.ui-badge--maker {
  background: rgba(211, 160, 175, 0.2);
  border-color: rgba(211, 160, 175, 0.7);
}

.ui-badge--explorer {
  background: rgba(147, 178, 153, 0.2);
  border-color: rgba(147, 178, 153, 0.7);
}
</style>
