<template>
  <div class="ui-window" :class="classes">
    <header v-if="hasHeader" class="ui-window__titlebar">
      <slot name="header">
        <div class="ui-window__titleblock">
          <p v-if="eyebrow" class="ui-window__eyebrow">{{ eyebrow }}</p>
          <p v-if="title" class="ui-window__title">{{ title }}</p>
          <p v-if="subtitle" class="ui-window__subtitle">{{ subtitle }}</p>
        </div>
        <div class="ui-window__actions">
          <slot name="header-actions" />
        </div>
      </slot>
    </header>
    <section
      class="ui-window__body"
      :class="{ 'ui-window__body--flush': bodyFlush, 'ui-window__body--spaced': hasHeader }"
    >
      <slot />
    </section>
  </div>
</template>

<script setup>
import { computed, useSlots } from 'vue'

const props = defineProps({
  title: {
    type: String,
    default: '',
  },
  subtitle: {
    type: String,
    default: '',
  },
  eyebrow: {
    type: String,
    default: '',
  },
  variant: {
    type: String,
    default: 'default',
  },
  padding: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg'].includes(value),
  },
  bodyFlush: {
    type: Boolean,
    default: false,
  },
})

const slots = useSlots()

const classes = computed(() => {
  const list = []
  if (props.variant && props.variant !== 'default') {
    list.push(`ui-window--${props.variant}`)
  }
  list.push(`ui-window--pad-${props.padding}`)
  return list
})

const hasHeader = computed(() => props.title || props.subtitle || props.eyebrow || Boolean(slots.header))
</script>

<style scoped>
.ui-window {
  background: var(--color-bg-elevated);
  border: var(--window-border-thickness) solid var(--color-border-strong);
  box-shadow: 0 0 0 1px var(--color-border-subtle), inset 0 0 0 1px rgba(255, 255, 255, 0.24);
  border-radius: 2px;
  color: var(--color-text-strong);
}

.ui-window__titlebar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid var(--color-border-subtle);
  padding-bottom: var(--space-2);
  margin-bottom: var(--space-2);
}

.ui-window__titleblock {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.ui-window__eyebrow {
  margin: 0;
  letter-spacing: 0.25em;
  text-transform: uppercase;
  font-size: var(--font-size-caption);
  color: var(--color-text-muted);
}

.ui-window__title {
  margin: 0;
  font-family: var(--font-family-heading);
  font-size: var(--font-size-subtitle);
  letter-spacing: 0.08em;
}

.ui-window__subtitle {
  margin: 0;
  font-size: 0.9rem;
  color: var(--color-text-muted);
}

.ui-window__body {
  margin-top: 0;
}

.ui-window__body--spaced {
  margin-top: var(--space-3);
}

.ui-window__body--flush {
  margin-top: 0;
}

.ui-window__actions :deep(*) {
  font-size: 0.9rem;
}

.ui-window--pad-sm {
  padding: var(--space-3);
}

.ui-window--pad-md {
  padding: var(--space-4);
}

.ui-window--pad-lg {
  padding: var(--space-6);
}
</style>
