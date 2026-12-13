<script setup>
import { ref } from 'vue'
import SectionHeading from '../ui/SectionHeading.vue'
import { profile, socials } from '../../data/portfolio'
import { MOTION, gsap, useSectionAnimation } from '../../composables/gsapSetup'

const root = ref(null)
const [emailUser, emailDomain] = profile.email.split('@')

useSectionAnimation(root, (mm) => {
  mm.add(MOTION, () => {
    gsap.from('[data-contact]', {
      y: 60,
      opacity: 0,
      duration: 1.1,
      ease: 'power3.out',
      stagger: 0.15,
      scrollTrigger: { trigger: root.value, start: 'top 60%', once: true },
    })
  })
})
</script>

<template>
  <section
    id="contact"
    ref="root"
    aria-labelledby="contact-title"
    class="relative overflow-x-clip py-28 md:py-40"
  >
    <div
      class="glow bottom-0 left-1/2 h-[40rem] w-[60rem] max-w-full -translate-x-1/2"
      aria-hidden="true"
    ></div>
    <div class="relative mx-auto max-w-7xl px-6 md:px-10">
      <SectionHeading id="contact-title" number="06" title="Contact" />

      <a
        v-magnetic="0.1"
        data-contact
        :href="`mailto:${profile.email}`"
        class="link-underline block w-fit max-w-full font-display text-[clamp(1.5rem,5vw,5rem)] leading-[1.05] font-bold tracking-tighter text-fg"
      >
        {{ emailUser }}<wbr />@{{ emailDomain }}
      </a>

      <div class="mt-16 grid gap-12 md:mt-24 md:grid-cols-2">
        <ul data-contact class="divide-y divide-line border-y border-line">
          <li v-for="social in socials" :key="social.label">
            <a
              :href="social.url"
              target="_blank"
              rel="noopener noreferrer"
              class="group flex items-center justify-between py-5 font-display text-2xl font-semibold tracking-tight transition-colors hover:text-accent md:text-3xl"
            >
              <span
                >{{ social.label }}
                <span class="ml-2 text-base font-normal text-muted">{{ social.handle }}</span></span
              >
              <span v-magnetic.parent="0.3" class="inline-block" aria-hidden="true">
                <span
                  class="inline-block transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  >↗</span
                >
              </span>
            </a>
          </li>
        </ul>
        <p data-contact class="self-end text-2xl md:text-right md:text-3xl">
          <a :href="profile.phone.href" class="link-underline font-display font-semibold">
            {{ profile.phone.label }}
          </a>
        </p>
      </div>
    </div>
  </section>
</template>
