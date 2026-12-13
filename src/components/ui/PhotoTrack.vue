<script setup>
import { ref } from 'vue'
import PhotoItem from './PhotoItem.vue'
import PhotoSeriesHeading from './PhotoSeriesHeading.vue'
import { MOTION_DESKTOP, gsap, useSectionAnimation } from '../../composables/gsapSetup'

defineProps({
  title: { type: String, required: true },
  intro: { type: String, default: '' },
  images: { type: Array, required: true },
  offset: { type: Number, default: 0 },
})

const emit = defineEmits(['open'])

const root = ref(null)
const track = ref(null)

useSectionAnimation(root, (mm) => {
  mm.add(MOTION_DESKTOP, () => {
    const wrap = root.value
    const el = track.value
    wrap.setAttribute('data-pinned', '')
    const distance = () => Math.max(el.scrollWidth - window.innerWidth, 0)
    gsap.to(el, {
      x: () => -distance(),
      ease: 'none',
      scrollTrigger: {
        trigger: wrap,
        start: 'top top',
        end: () => `+=${distance()}`,
        pin: true,
        scrub: 0.6,
        invalidateOnRefresh: true,
      },
    })
    return () => wrap.removeAttribute('data-pinned')
  })
})
</script>

<template>
  <div
    ref="root"
    class="group/pin relative data-pinned:flex data-pinned:h-screen data-pinned:flex-col data-pinned:justify-center data-pinned:overflow-hidden"
  >
    <div class="mx-auto w-full max-w-7xl px-6 md:px-10">
      <PhotoSeriesHeading :title="title" :intro="intro" />
      <p
        class="-mt-4 mb-6 flex items-center gap-2 text-sm text-muted group-data-pinned/pin:hidden md:-mt-6"
      >
        <span>{{ images.length }} photos · Faites glisser pour voir la suite</span>
        <span class="swipe-hint text-primary-soft" aria-hidden="true">→</span>
      </p>
    </div>
    <ul
      ref="track"
      class="flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-4 group-data-pinned/pin:w-max group-data-pinned/pin:snap-none group-data-pinned/pin:overflow-visible group-data-pinned/pin:px-10 md:scroll-px-10 md:gap-8 md:px-10"
    >
      <li
        v-for="(image, i) in images"
        :key="image.src"
        class="aspect-4/5 w-[78vw] max-w-sm shrink-0 snap-start overflow-hidden rounded-2xl md:aspect-(--ratio) md:h-[62vh] md:w-auto md:max-w-none"
        :style="{ '--ratio': `${image.width} / ${image.height}` }"
      >
        <PhotoItem :image="image" fit="cover" @open="emit('open', offset + i, $event)" />
      </li>
    </ul>
  </div>
</template>
