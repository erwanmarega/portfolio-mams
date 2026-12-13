<script setup>
import { ref } from 'vue'
import SectionHeading from '../ui/SectionHeading.vue'
import { about } from '../../data/portfolio'
import { MOTION, gsap, useSectionAnimation } from '../../composables/gsapSetup'

const root = ref(null)

useSectionAnimation(root, (mm) => {
  mm.add(MOTION, () => {
    gsap.fromTo(
      '[data-about-img]',
      { clipPath: 'inset(100% 0% 0% 0%)', scale: 1.15 },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        scale: 1,
        duration: 1.5,
        ease: 'power4.out',
        scrollTrigger: { trigger: '[data-about-img]', start: 'top 80%', once: true },
      },
    )
    gsap.from('[data-about-text]', {
      y: 50,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      stagger: 0.18,
      scrollTrigger: { trigger: '[data-about-text]', start: 'top 85%', once: true },
    })
  })
})
</script>

<template>
  <section
    id="about"
    ref="root"
    aria-labelledby="about-title"
    class="relative overflow-x-clip py-28 md:py-40"
  >
    <div class="glow glow-pink top-1/3 right-[-8rem] h-[36rem] w-[36rem]" aria-hidden="true"></div>
    <div class="relative mx-auto max-w-7xl px-10 md:px-10">
      <SectionHeading id="about-title" number="05" title="À propos" />
      <div class="grid gap-12 md:grid-cols-12 md:items-center md:gap-10">
        <div class="md:col-span-5">
          <img
            data-about-img
            :src="about.image.src"
            :width="about.image.width"
            :height="about.image.height"
            :alt="about.image.alt"
            loading="lazy"
            decoding="async"
            class="block h-auto w-full rounded-3xl border border-primary/40 shadow-2xl shadow-primary/20"
          />
        </div>
        <div class="space-y-8 md:col-span-6 md:col-start-7">
          <p
            v-for="(text, i) in about.paragraphs"
            :key="i"
            data-about-text
            :class="i === 0 ? 'text-2xl leading-snug md:text-3xl' : 'text-lg text-muted md:text-xl'"
          >
            {{ text }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
