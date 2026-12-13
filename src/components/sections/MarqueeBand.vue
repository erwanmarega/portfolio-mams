<script setup>
import { ref } from 'vue'
import { marqueeItems } from '../../data/portfolio'
import { MOTION, ScrollTrigger, gsap, useSectionAnimation } from '../../composables/gsapSetup'

const root = ref(null)
const track = ref(null)

useSectionAnimation(root, (mm) => {
  mm.add(MOTION, () => {
    const loop = gsap.to(track.value, { xPercent: -50, duration: 28, ease: 'none', repeat: -1 })
    let direction = 1
    ScrollTrigger.create({
      trigger: root.value,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => {
        const velocity = self.getVelocity()
        if (velocity !== 0) direction = velocity > 0 ? 1 : -1
        const boost = 1 + Math.min(Math.abs(velocity) / 250, 8)
        gsap.to(loop, { timeScale: direction * boost, duration: 0.3, overwrite: true })
        gsap.to(loop, { timeScale: direction, duration: 1.2, delay: 0.3 })
      },
    })
  })
})
</script>

<template>
  <div
    ref="root"
    aria-hidden="true"
    class="relative overflow-hidden border-y border-line bg-surface py-6 select-none md:py-8"
  >
    <div ref="track" class="flex w-max whitespace-nowrap">
      <div v-for="copy in 2" :key="copy" class="flex shrink-0">
        <p
          v-for="n in 3"
          :key="n"
          class="flex shrink-0 items-center font-display text-[clamp(2.5rem,7vw,6rem)] leading-none font-bold tracking-tighter text-fg"
        >
          <template v-for="item in marqueeItems" :key="item">
            <span class="px-6 md:px-10">{{ item }}</span>
            <span class="text-accent">✦</span>
          </template>
        </p>
      </div>
    </div>
  </div>
</template>
