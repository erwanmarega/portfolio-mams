<script setup>
import { computed, ref } from 'vue'
import { useSmoothScroll } from '../../composables/useSmoothScroll'

const props = defineProps({
  images: { type: Array, required: true },
})

const smooth = useSmoothScroll()
const dialog = ref(null)
const index = ref(0)
const isOpen = ref(false)
let trigger = null

const current = computed(() => props.images[index.value])
const total = computed(() => props.images.length)

function open(i, triggerEl) {
  index.value = i
  trigger = triggerEl ?? document.activeElement
  isOpen.value = true
  smooth.stop()
  dialog.value?.showModal()
}

function close() {
  dialog.value?.close()
}

function onClose() {
  isOpen.value = false
  smooth.start()
  trigger?.focus()
  trigger = null
}

function step(delta) {
  index.value = (index.value + delta + total.value) % total.value
}

function onKeydown(event) {
  if (event.key === 'ArrowRight') {
    event.preventDefault()
    step(1)
  } else if (event.key === 'ArrowLeft') {
    event.preventDefault()
    step(-1)
  }
}

defineExpose({ open })
</script>

<template>
  <dialog
    ref="dialog"
    aria-label="Visionneuse photo"
    class="fixed inset-0 m-0 h-full max-h-none w-full max-w-none bg-transparent text-fg backdrop:bg-night/95 backdrop:backdrop-blur-md"
    @close="onClose"
    @keydown="onKeydown"
  >
    <div
      v-if="isOpen"
      class="flex h-full w-full flex-col items-center justify-center gap-4 p-4 md:p-10"
      @click.self="close"
    >
      <button
        type="button"
        class="absolute top-4 right-4 rounded-full border border-line bg-surface p-3 text-fg transition-colors hover:bg-surface-hi md:top-8 md:right-8"
        aria-label="Fermer"
        @click="close"
      >
        <svg
          class="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          aria-hidden="true"
        >
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>

      <img
        :key="current.src"
        :src="current.src"
        :width="current.width"
        :height="current.height"
        :alt="current.alt"
        decoding="async"
        class="max-h-[75vh] w-auto max-w-full rounded-xl border border-primary/40 object-contain shadow-2xl shadow-primary/20"
        @click.stop
      />

      <p class="max-w-xl text-center text-sm text-muted">
        {{ current.alt }}
        <span class="ml-2 text-primary-soft" aria-hidden="true">{{ index + 1 }} / {{ total }}</span>
      </p>

      <div class="flex gap-3">
        <button
          type="button"
          class="rounded-full border border-line bg-surface px-5 py-2 text-sm text-fg transition-colors hover:bg-surface-hi"
          aria-label="Photo précédente"
          @click="step(-1)"
        >
          ←
        </button>
        <button
          type="button"
          class="rounded-full border border-line bg-surface px-5 py-2 text-sm text-fg transition-colors hover:bg-surface-hi"
          aria-label="Photo suivante"
          @click="step(1)"
        >
          →
        </button>
      </div>
    </div>
  </dialog>
</template>
