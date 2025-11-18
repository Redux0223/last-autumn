<template>
  <form class="input-bar" @submit.prevent="handleSubmit">
    <label class="prompt" v-if="prompt">
      <span class="prompt__label">提示</span>
      <span class="prompt__text">{{ prompt }}</span>
    </label>
    <div class="input-bar__row" :class="{ 'input-bar__row--disabled': !enabled }">
      <input v-model="draft" class="input" :placeholder="placeholder" :disabled="!enabled" />
      <UiButton class="input-btn" size="sm" type="submit" :disabled="!enabled || !draft.trim()">
        {{ submitLabel }}
      </UiButton>
      <UiButton
        v-if="showCancel"
        class="input-btn"
        size="sm"
        variant="ghost"
        type="button"
        @click="emitCancel"
      >
        {{ cancelLabel }}
      </UiButton>
    </div>
  </form>
</template>

<script setup>
import { ref, watch } from 'vue'
import UiButton from '@/shared/ui/UiButton.vue'

const props = defineProps({
  enabled: {
    type: Boolean,
    default: false,
  },
  placeholder: {
    type: String,
    default: '请在这里输入台词。',
  },
  prompt: {
    type: String,
    default: '',
  },
  defaultValue: {
    type: String,
    default: '',
  },
  showCancel: {
    type: Boolean,
    default: false,
  },
  submitLabel: {
    type: String,
    default: '发送',
  },
  cancelLabel: {
    type: String,
    default: '取消',
  },
})

const emit = defineEmits(['submit', 'cancel'])
const draft = ref('')
const lastDefault = ref(props.defaultValue || '')

watch(
  () => props.defaultValue,
  (val, oldVal) => {
    const next = val || ''
    if (!props.enabled || draft.value === '' || draft.value === (oldVal || '')) {
      draft.value = next
    }
    lastDefault.value = next
  },
  { immediate: true },
)

watch(
  () => props.enabled,
  (enabled) => {
    if (!enabled) {
      draft.value = ''
    } else if (draft.value === '' && lastDefault.value) {
      draft.value = lastDefault.value
    }
  },
)

const handleSubmit = () => {
  if (!props.enabled) return
  const text = draft.value.trim()
  emit('submit', text)
  draft.value = ''
}

const emitCancel = () => {
  emit('cancel')
  draft.value = ''
}
</script>

<style scoped>
.input-bar {
  display: flex;
  flex-direction: column;
  gap: var(--space-2);
  padding: var(--space-3) var(--space-4);
  background: var(--color-bg-panel);
  border: 1px solid var(--color-border-subtle);
  border-radius: 2px;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.35);
}

.prompt {
  display: flex;
  gap: var(--space-2);
  align-items: baseline;
  font-size: 0.85rem;
  color: var(--color-text-muted);
}

.prompt__label {
  padding: 2px var(--space-2);
  border-radius: 2px;
  border: 1px solid var(--color-border-strong);
  background: var(--color-bg-elevated);
  font-size: 0.7rem;
  letter-spacing: 0.2em;
}

.prompt__text {
  flex: 1;
}

.input-bar__row {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  background: var(--color-bg-elevated);
  border-radius: 2px;
  padding: var(--space-2) var(--space-3);
  border: 1px solid var(--color-border-subtle);
}

.input-bar__row--disabled {
  opacity: 0.55;
}

.input {
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  color: var(--color-text-strong);
  font-size: 1rem;
}

.input::placeholder {
  color: var(--color-text-subtle);
}

.input-btn {
  flex-shrink: 0;
}
</style>
