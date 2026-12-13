<script setup>
import { ref } from 'vue'
import PhotoItem from './PhotoItem.vue'
import PhotoSeriesHeading from './PhotoSeriesHeading.vue'
import { MOTION, MOTION_DESKTOP, gsap, useSectionAnimation } from '../../composables/gsapSetup'

const props = defineProps({
  title: { type: String, required: true },
  intro: { type: String, default: '' },
  images: { type: Array, required: true },
  offset: { type: Number, default: 0 },
  classes: { type: Array, default: () => [] },
  speeds: { type: Array, default: () => [] },
  glow: { type: Boolean, default: false },
})

const emit = defineEmits(['open'])

const root = ref(null)

useSectionAnimation(root, (mm) => {
  mm.add(MOTION_DESKTOP, () => {
    gsap.utils.toArray('[data-grid-item]', root.value).forEach((item, i) => {
      gsap.to(item, {
        yPercent: props.speeds[i] ?? 0,
        ease: 'none',
        scrollTrigger: { trigger: item, start: 'top bottom', end: 'bottom top', scrub: true },
      })
    })
  })

  mm.add(MOTION, () => {
    gsap.utils.toArray('[data-grid-clip]', root.value).forEach((item) => {
      gsap.fromTo(
        item,
        { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.1 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          scale: 1,
          duration: 1.4,
          ease: 'power4.out',
          scrollTrigger: { trigger: item, start: 'top 85%', once: true },
        },
      )
    })
  })
})
</script>

<template>
  <div ref="root" class="relative mx-auto max-w-7xl px-6 md:px-10">
    <div
      v-if="glow"
      class="glow glow-pink top-1/3 right-0 h-[32rem] w-[32rem]"
      aria-hidden="true"
    ></div>
    <PhotoSeriesHeading :title="title" :intro="intro" />
    <ul class="relative grid grid-cols-12 gap-x-4 gap-y-10 md:gap-x-8 md:gap-y-24">
      <li v-for="(image, i) in images" :key="image.src" data-grid-item :class="classes[i]">
        <PhotoItem :image="image" data-grid-clip @open="emit('open', offset + i, $event)" />
      </li>
    </ul>
  </div>
</template>
