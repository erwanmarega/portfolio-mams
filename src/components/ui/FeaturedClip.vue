<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { featuredClip as clip } from '../../data/portfolio'
import { MOTION_DESKTOP, gsap, useSectionAnimation } from '../../composables/gsapSetup'
import { useSmoothScroll } from '../../composables/useSmoothScroll'

const smooth = useSmoothScroll()
const root = ref(null)
const stage = ref(null)
const teaser = ref(null)
const ambient = ref(null)
const dialog = ref(null)
const player = ref(null)
const isOpen = ref(false)

const still =
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
  Boolean(navigator.connection?.saveData)

let observer = null
let inView = false
let trigger = null

function playDecor() {
  if (still || isOpen.value) return
  teaser.value?.play().catch(() => {})
  ambient.value?.play().catch(() => {})
}

function pauseDecor() {
  teaser.value?.pause()
  ambient.value?.pause()
}

function open(event) {
  trigger = event?.currentTarget ?? document.activeElement
  isOpen.value = true
  pauseDecor()
  smooth.stop()
  dialog.value?.showModal()
  player.value?.play().catch(() => {})
}

function close() {
  dialog.value?.close()
}

function onClose() {
  player.value?.pause()
  isOpen.value = false
  smooth.start()
  trigger?.focus()
  trigger = null
  if (inView) playDecor()
}

onMounted(() => {
  if (still) return
  observer = new IntersectionObserver(
    ([entry]) => {
      inView = entry.isIntersecting
      if (inView) playDecor()
      else pauseDecor()
    },
    { rootMargin: '200px' },
  )
  observer.observe(root.value)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  observer = null
  if (isOpen.value) smooth.start()
})

useSectionAnimation(root, (mm) => {
  mm.add(MOTION_DESKTOP, () => {
    root.value.dataset.pinned = ''
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: stage.value,
        start: 'top top',
        end: '+=150%',
        pin: true,
        scrub: 0.6,
        invalidateOnRefresh: true,
      },
    })
    tl.fromTo('[data-clip-ambient]', { opacity: 0.15 }, { opacity: 0.6, duration: 0.7 }, 0)
      .to(
        '[data-clip-card]',
        { height: () => stage.value.clientHeight, borderRadius: 0, duration: 0.7 },
        0,
      )
      .to('[data-clip-word="left"]', { xPercent: -60, opacity: 0, duration: 0.7 }, 0)
      .to('[data-clip-word="right"]', { xPercent: 60, opacity: 0, duration: 0.7 }, 0)
      .to('[data-clip-hint]', { opacity: 0, duration: 0.3 }, 0)
      .fromTo('[data-clip-info]', { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.3 }, 0.7)
    return () => {
      delete root.value.dataset.pinned
    }
  })
})
</script>

<template>
  <div ref="root" class="group/clip">
    <div
      ref="stage"
      class="relative mx-6 flex flex-col items-center gap-8 overflow-hidden rounded-3xl px-4 py-10 md:mx-10 2xl:mx-auto 2xl:max-w-7xl group-data-pinned/clip:mx-0 group-data-pinned/clip:max-w-none group-data-pinned/clip:h-screen group-data-pinned/clip:flex-row group-data-pinned/clip:justify-center group-data-pinned/clip:rounded-none group-data-pinned/clip:p-0"
    >
      <div
        data-clip-ambient
        class="absolute inset-0 opacity-50 group-data-pinned/clip:opacity-15"
        aria-hidden="true"
      >
        <img
          v-if="still"
          :src="clip.poster"
          alt=""
          class="h-full w-full scale-[1.2] object-cover blur-[60px] saturate-[1.4]"
        />
        <video
          v-else
          ref="ambient"
          :src="clip.ambient"
          :poster="clip.poster"
          tabindex="-1"
          aria-hidden="true"
          muted
          loop
          playsinline
          preload="none"
          class="h-full w-full scale-[1.2] object-cover blur-[60px] saturate-[1.4]"
        ></video>
      </div>

      <h3
        class="relative z-[1] text-center font-display text-5xl leading-[0.95] font-bold tracking-tighter group-data-pinned/clip:pointer-events-none group-data-pinned/clip:absolute group-data-pinned/clip:inset-0 group-data-pinned/clip:flex group-data-pinned/clip:items-center group-data-pinned/clip:justify-center group-data-pinned/clip:text-[clamp(3rem,7vw,8rem)] group-data-pinned/clip:whitespace-nowrap"
      >
        <span data-clip-word="left" class="block group-data-pinned/clip:inline-block">Dernier</span>
        <span
          class="hidden w-[calc(68vh*0.5625+5vw)] shrink-0 group-data-pinned/clip:block"
          aria-hidden="true"
        ></span>
        <span data-clip-word="right" class="block group-data-pinned/clip:inline-block"
          >tournage</span
        >
      </h3>

      <button
        data-clip-card
        data-cursor="Lire"
        type="button"
        :aria-label="`Regarder le clip : ${clip.label}`"
        class="group/card relative z-10 aspect-[9/16] w-[min(100%,calc(80vh*0.5625))] shrink-0 cursor-pointer overflow-hidden rounded-[2rem] border border-primary/40 bg-surface shadow-2xl shadow-primary/30 focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-night focus-visible:outline-none group-data-pinned/clip:h-[68vh] group-data-pinned/clip:w-auto"
        @click="open"
      >
        <video
          ref="teaser"
          :src="clip.teaser"
          :poster="clip.poster"
          :width="clip.width"
          :height="clip.height"
          tabindex="-1"
          aria-hidden="true"
          muted
          loop
          playsinline
          preload="none"
          class="pointer-events-none absolute inset-0 h-full w-full bg-night object-cover"
        ></video>
        <span
          data-clip-hint
          class="absolute bottom-5 left-1/2 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full bg-night/60 text-fg backdrop-blur-md transition-transform group-hover/card:scale-110"
          aria-hidden="true"
        >
          <svg class="ml-0.5 h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
      </button>

      <div
        data-clip-info
        class="relative z-20 flex max-w-sm flex-col items-center gap-4 text-center group-data-pinned/clip:absolute group-data-pinned/clip:right-[4vw] group-data-pinned/clip:bottom-12 group-data-pinned/clip:w-[clamp(11rem,22vw,20rem)] group-data-pinned/clip:items-start group-data-pinned/clip:text-left"
      >
        <p
          class="rounded-full border border-accent/50 px-3 py-1 text-xs font-medium tracking-[0.25em] text-accent uppercase"
        >
          {{ clip.eyebrow }}
        </p>
        <p class="text-lg text-muted">{{ clip.description }}</p>
        <button
          v-magnetic
          type="button"
          class="inline-flex items-center gap-3 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-primary-soft hover:text-night focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-night focus-visible:outline-none"
          @click="open"
        >
          <svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M8 5v14l11-7z" />
          </svg>
          Regarder le clip en entier · {{ clip.duration }}
        </button>
      </div>
    </div>

    <dialog
      ref="dialog"
      :aria-label="clip.label"
      class="fixed inset-0 m-0 h-full max-h-none w-full max-w-none bg-transparent text-fg backdrop:bg-night/95 backdrop:backdrop-blur-md"
      @close="onClose"
    >
      <div class="flex h-full w-full items-center justify-center p-4 md:p-10" @click.self="close">
        <button
          type="button"
          class="absolute top-4 right-4 z-10 rounded-full border border-line bg-surface p-3 text-fg transition-colors hover:bg-surface-hi focus-visible:ring-2 focus-visible:ring-accent focus-visible:outline-none md:top-8 md:right-8"
          aria-label="Fermer la vidéo"
          @click="close"
        >
          <svg
            class="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            aria-hidden="true"
          >
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
        <video
          ref="player"
          :src="clip.src"
          :poster="clip.poster"
          :width="clip.width"
          :height="clip.height"
          :aria-label="clip.label"
          controls
          playsinline
          preload="none"
          class="aspect-[9/16] h-full max-h-full w-auto max-w-full rounded-xl border border-primary/40 bg-night object-contain shadow-2xl shadow-primary/20"
        ></video>
      </div>
    </dialog>
  </div>
</template>
