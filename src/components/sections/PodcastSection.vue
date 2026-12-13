<script setup>
import { ref } from 'vue'
import SectionHeading from '../ui/SectionHeading.vue'
import { podcasts } from '../../data/portfolio'
import { MOTION_DESKTOP, gsap, useSectionAnimation } from '../../composables/gsapSetup'

const root = ref(null)
const list = ref(null)

useSectionAnimation(root, (mm) => {
  mm.add(MOTION_DESKTOP, () => {
    const el = list.value
    el.setAttribute('data-stacked', '')
    const items = gsap.utils.toArray('[data-podcast]')
    items.forEach((item, i) => {
      const next = items[i + 1]
      if (!next) return
      gsap.to(item.firstElementChild, {
        scale: 0.9,
        filter: 'brightness(0.45)',
        ease: 'none',
        scrollTrigger: { trigger: next, start: 'top 80%', end: 'top 20%', scrub: true },
      })
    })
    return () => el.removeAttribute('data-stacked')
  })
})
</script>

<template>
  <section id="podcast" ref="root" aria-labelledby="podcast-title" class="relative py-28 md:py-40">
    <div class="mx-auto max-w-7xl px-6 md:px-10">
      <SectionHeading id="podcast-title" number="03" title="Podcast" />
      <ul ref="list" class="group/stack flex flex-col gap-10">
        <li
          v-for="podcast in podcasts"
          :key="podcast.title"
          data-podcast
          class="group-data-stacked/stack:sticky group-data-stacked/stack:top-28 group-data-stacked/stack:pb-[18vh] group-data-stacked/stack:last:pb-0"
        >
          <article
            class="origin-top overflow-hidden rounded-3xl border border-line bg-surface p-5 md:p-10"
          >
            <div v-tilt="3" class="grid gap-8 md:grid-cols-2 md:items-center md:gap-12">
              <div class="overflow-hidden rounded-2xl border border-primary/40">
                <img
                  :src="podcast.image.src"
                  :width="podcast.image.width"
                  :height="podcast.image.height"
                  :alt="podcast.image.alt"
                  loading="lazy"
                  decoding="async"
                  class="block h-auto w-full"
                />
              </div>
              <div>
                <h3
                  class="font-display text-4xl leading-none font-bold tracking-tighter md:text-6xl"
                >
                  {{ podcast.title }}
                </h3>
                <p class="mt-6 max-w-md text-lg text-muted">{{ podcast.description }}</p>
                <a
                  :href="podcast.link.url"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="group/link mt-8 inline-flex items-center gap-2 text-lg font-medium text-primary-soft hover:text-fg"
                >
                  <span class="link-underline">{{ podcast.link.label }}</span>
                  <span
                    aria-hidden="true"
                    class="transition-transform group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
                    >↗</span
                  >
                </a>
              </div>
            </div>
          </article>
        </li>
      </ul>
    </div>
  </section>
</template>
