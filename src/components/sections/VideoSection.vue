<script setup>
import { ref } from 'vue'
import SectionHeading from '../ui/SectionHeading.vue'
import FeaturedClip from '../ui/FeaturedClip.vue'
import { videos } from '../../data/portfolio'
import { MOTION, gsap, useSectionAnimation } from '../../composables/gsapSetup'

const root = ref(null)

function pauseOthers(event) {
  const current = event.target
  if (!current.matches('video[controls]')) return
  root.value.querySelectorAll('video[controls]').forEach((player) => {
    if (player !== current) player.pause()
  })
}

useSectionAnimation(root, (mm) => {
  mm.add(MOTION, () => {
    gsap.utils.toArray('[data-video]').forEach((item, i) => {
      gsap.fromTo(
        item,
        { rotation: i % 2 === 0 ? -8 : 8, scale: 0.8, yPercent: 15, opacity: 0.2 },
        {
          rotation: 0,
          scale: 1,
          yPercent: 0,
          opacity: 1,
          ease: 'none',
          scrollTrigger: { trigger: item, start: 'top 95%', end: 'top 45%', scrub: true },
        },
      )
    })
  })
})
</script>

<template>
  <section
    id="video"
    ref="root"
    aria-labelledby="video-title"
    class="relative overflow-x-clip py-28 md:py-40"
    @play.capture="pauseOthers"
  >
    <div class="glow top-1/3 right-[-10rem] h-[44rem] w-[44rem]" aria-hidden="true"></div>
    <div class="relative mx-auto max-w-7xl px-6 md:px-10">
      <SectionHeading id="video-title" number="02" title="Vidéo" />
    </div>
    <FeaturedClip class="relative mb-24 md:mb-32" />
    <div class="relative mx-auto max-w-7xl px-6 md:px-10">
      <h3 class="mb-10 text-center font-display text-3xl font-semibold tracking-tight md:mb-14">
        Autres vidéos
      </h3>
      <ul class="mx-auto grid max-w-3xl gap-14 md:grid-cols-2 md:gap-10">
        <li v-for="(video, i) in videos" :key="video.src" data-video :class="i === 1 && 'md:mt-24'">
          <figure>
            <div
              class="overflow-hidden rounded-2xl border border-primary/40 bg-surface shadow-2xl shadow-primary/20"
            >
              <video
                :src="video.src"
                :poster="video.poster"
                :width="video.width"
                :height="video.height"
                :aria-label="video.title"
                controls
                playsinline
                preload="none"
                class="block aspect-[9/16] w-full bg-night object-cover"
              ></video>
            </div>
            <figcaption class="mt-4 font-display text-xl font-semibold tracking-tight">
              {{ video.title }}
            </figcaption>
          </figure>
        </li>
      </ul>
    </div>
  </section>
</template>
