<script setup>
import { ref } from 'vue'
import SectionHeading from '../ui/SectionHeading.vue'
import { label } from '../../data/portfolio'
import { MOTION, gsap, useSectionAnimation } from '../../composables/gsapSetup'

const root = ref(null)
const paragraphs = label.paragraphs.map((text) => text.split(' '))

useSectionAnimation(root, (mm) => {
  mm.add(MOTION, () => {
    gsap.utils.toArray('[data-words]').forEach((p) => {
      gsap.fromTo(
        p.querySelectorAll('[data-word]'),
        { opacity: 0.15 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.1,
          scrollTrigger: { trigger: p, start: 'top 85%', end: 'bottom 55%', scrub: true },
        },
      )
    })
    gsap.to('[data-logo]', {
      rotation: 360,
      ease: 'none',
      scrollTrigger: { trigger: root.value, start: 'top bottom', end: 'bottom top', scrub: true },
    })
    gsap.fromTo(
      '[data-studio-img]',
      { yPercent: -8 },
      {
        yPercent: 8,
        ease: 'none',
        scrollTrigger: {
          trigger: '[data-studio]',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      },
    )
  })
})
</script>

<template>
  <section
    id="label"
    ref="root"
    aria-labelledby="label-title"
    class="relative overflow-x-clip py-28 md:py-40"
  >
    <div class="glow top-1/4 -left-40 h-[44rem] w-[44rem]" aria-hidden="true"></div>
    <div class="relative mx-auto max-w-7xl px-6 md:px-10">
      <SectionHeading id="label-title" number="04" title="3.8 Record" />

      <div class="grid gap-16 md:grid-cols-12 md:gap-8">
        <div class="md:col-span-7">
          <p
            v-for="(words, i) in paragraphs"
            :key="i"
            data-words
            class="mb-8 font-display text-3xl leading-tight font-semibold tracking-tight md:text-5xl md:leading-[1.1]"
          >
            <span class="sr-only">{{ label.paragraphs[i] }}</span>
            <span aria-hidden="true">
              <template v-for="(word, w) in words" :key="w">
                <span data-word>{{ word }}</span>{{ ' ' }}
              </template>
            </span>
          </p>
        </div>

        <div class="flex items-start justify-center md:col-span-4 md:col-start-9">
          <img
            data-logo
            :src="label.logo.src"
            :width="label.logo.width"
            :height="label.logo.height"
            :alt="label.logo.alt"
            loading="lazy"
            decoding="async"
            class="aspect-square w-3/4 rounded-full border border-primary/50 object-cover shadow-2xl shadow-primary/30 md:w-full"
          />
        </div>
      </div>

      <div class="mt-24 grid gap-12 md:mt-36 md:grid-cols-12 md:items-end md:gap-8">
        <div
          data-studio
          class="relative aspect-[3/4] overflow-hidden rounded-3xl border border-primary/40 md:col-span-5"
        >
          <img
            data-studio-img
            :src="label.studio.src"
            :width="label.studio.width"
            :height="label.studio.height"
            :alt="label.studio.alt"
            loading="lazy"
            decoding="async"
            class="absolute inset-x-0 -top-[10%] h-[120%] w-full object-cover"
          />
        </div>

        <div class="md:col-span-6 md:col-start-7">
          <a
            v-tilt
            :href="label.channel.url"
            target="_blank"
            rel="noopener noreferrer"
            class="group block overflow-hidden rounded-2xl border border-primary/40 bg-surface shadow-xl shadow-primary/10 transition-[translate,border-color,box-shadow] duration-500 hover:-translate-y-2 hover:border-accent hover:shadow-primary/40 motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <img
              :src="label.channel.image.src"
              :width="label.channel.image.width"
              :height="label.channel.image.height"
              :alt="label.channel.image.alt"
              loading="lazy"
              decoding="async"
              class="block h-auto w-full"
            />
          </a>
          <a
            :href="label.channel.url"
            target="_blank"
            rel="noopener noreferrer"
            class="group/link mt-6 inline-flex items-center gap-2 text-lg font-medium text-primary-soft hover:text-fg"
          >
            <span class="link-underline">{{ label.channel.linkLabel }}</span>
            <span
              aria-hidden="true"
              class="transition-transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
              >↗</span
            >
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
