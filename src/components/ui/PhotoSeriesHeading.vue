<script setup>
defineProps({
  title: { type: String, required: true },
  intro: { type: String, default: '' },
})
</script>

<template>
  <div class="relative mb-8 md:mb-10">
    <h3 class="font-display text-3xl font-semibold tracking-tight md:text-5xl">{{ title }}</h3>
    <p v-if="intro" class="mt-3 max-w-xl text-muted">{{ intro }}</p>
  </div>
</template>
