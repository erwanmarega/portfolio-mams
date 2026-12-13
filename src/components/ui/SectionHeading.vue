<script setup>
defineProps({
  id: { type: String, required: true },
  title: { type: String, required: true },
  number: { type: String, required: true },
})
</script>

<template>
  <div class="mb-12 md:mb-20">
    <p
      class="mb-4 font-sans text-sm font-medium tracking-[0.25em] text-primary-soft uppercase"
      aria-hidden="true"
    >
      {{ number }} — {{ title }}
    </p>
    <h2
      :id="id"
      class="pt-[0.14em] font-display text-[clamp(3.5rem,13vw,11rem)] leading-[0.9] font-bold tracking-tighter"
    >
      {{ title }}
    </h2>
  </div>
</template>
