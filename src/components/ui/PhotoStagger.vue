<script setup>
import { ref } from 'vue'
import PhotoItem from './PhotoItem.vue'
import PhotoSeriesHeading from './PhotoSeriesHeading.vue'
import { MOTION, gsap, useSectionAnimation } from '../../composables/gsapSetup'

defineProps({
  title: { type: String, required: true },
  intro: { type: String, default: '' },
  images: { type: Array, required: true },
  offset: { type: Number, default: 0 },
})

const emit = defineEmits(['open'])

const root = ref(null)

useSectionAnimation(root, (mm) => {
  mm.add(MOTION, () => {
    gsap.fromTo(
      '[data-stagger]',
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.15,
        scrollTrigger: { trigger: root.value.querySelector('ul'), start: 'top 85%', once: true },
      },
    )
  })
})
</script>

<template>
  <div ref="root" class="relative mx-auto max-w-7xl px-6 md:px-10">
    <PhotoSeriesHeading :title="title" :intro="intro" />
    <ul class="mx-auto grid max-w-4xl grid-cols-3 gap-3 sm:gap-6 md:gap-8">
      <li
        v-for="(image, i) in images"
        :key="image.src"
        data-stagger
        class="rounded-2xl border border-primary/30 bg-surface p-2 shadow-lg shadow-black/40 sm:p-3"
      >
        <PhotoItem :image="image" @open="emit('open', offset + i, $event)" />
      </li>
    </ul>
  </div>
</template>
