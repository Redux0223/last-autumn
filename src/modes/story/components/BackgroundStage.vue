<template>
  <div class="stage">
    <img
      v-if="previousSrc"
      :src="previousSrc"
      alt="上一幕背景图"
      class="layer layer--previous"
      :class="{ fading: isTransitioning }"
    />
    <img
      v-if="currentSrc"
      :src="currentSrc"
      alt="当前背景图"
      class="layer layer--current"
      :class="{ entering: isTransitioning }"
    />
    <div class="overlay"></div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

const props = defineProps({
  src: {
    type: String,
    default: '',
  },
})

const currentSrc = ref(props.src)
const previousSrc = ref('')
const isTransitioning = ref(false)
const prefersReducedMotion = ref(false)
let detachMotionListener = null

const handleMotionChange = (event) => {
  prefersReducedMotion.value = event.matches
}

onMounted(() => {
  if (typeof window === 'undefined') return
  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  handleMotionChange(mediaQuery)
  const listener = (event) => handleMotionChange(event)
  if (typeof mediaQuery.addEventListener === 'function') {
    mediaQuery.addEventListener('change', listener)
    detachMotionListener = () => mediaQuery.removeEventListener('change', listener)
  } else if (typeof mediaQuery.addListener === 'function') {
    mediaQuery.addListener(listener)
    detachMotionListener = () => mediaQuery.removeListener(listener)
  }
})

onBeforeUnmount(() => {
  if (detachMotionListener) {
    detachMotionListener()
    detachMotionListener = null
  }
})

watch(
  () => props.src,
  (nv) => {
    if (!nv || nv === currentSrc.value) return
    previousSrc.value = currentSrc.value
    currentSrc.value = nv
    if (prefersReducedMotion.value) {
      isTransitioning.value = false
      previousSrc.value = ''
      return
    }
    requestAnimationFrame(() => {
      isTransitioning.value = true
      setTimeout(() => {
        isTransitioning.value = false
        previousSrc.value = ''
      }, 480)
    })
  },
  { immediate: true },
)
</script>

<style scoped>
.stage {
  position: absolute;
  inset: 0;
  overflow: hidden;
  background: #0d0a15;
}

.layer {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transition: opacity 0.48s ease, transform 0.48s ease;
}

.layer--current {
  opacity: 1;
}

.layer--current.entering {
  transform: scale(1.02);
}

.layer--previous {
  opacity: 1;
}

.layer--previous.fading {
  opacity: 0;
}

.overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(247, 243, 234, 0.3), rgba(247, 243, 234, 0.88) 70%);
  pointer-events: none;
}

@media (prefers-reduced-motion: reduce) {
  .layer {
    transition: none;
  }
}
</style>
