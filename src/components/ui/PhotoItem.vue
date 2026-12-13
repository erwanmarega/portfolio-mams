<script setup>
defineProps({
  image: { type: Object, required: true },
  fit: { type: String, default: 'auto' },
})

defineEmits(['open'])
</script>

<template>
  <button
    v-tilt
    type="button"
    data-cursor="Voir"
    class="group block overflow-hidden rounded-2xl border border-primary/40 bg-surface transition-colors hover:border-accent"
    :class="fit === 'cover' ? 'h-full w-full' : 'w-full'"
    :aria-label="`Agrandir la photo : ${image.alt}`"
    @click="$emit('open', $event)"
  >
    <img
      :src="image.src"
      :width="image.width"
      :height="image.height"
      :alt="image.alt"
      loading="lazy"
      decoding="async"
      class="block w-full transition-transform duration-700 group-hover:scale-105"
      :class="fit === 'cover' ? 'h-full object-cover' : 'h-auto'"
    />
  </button>
</template>
