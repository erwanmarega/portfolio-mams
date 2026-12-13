<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { heroImages, profile } from '../../data/portfolio'
import { MOTION, gsap, useSectionAnimation } from '../../composables/gsapSetup'
import { onPointerMove, watchPointerEnabled } from '../../composables/pointer'

const root = ref(null)
const words = profile.name.split(' ').map((word) => Array.from(word))

let unwatch = null
let stop = null

function startParallax() {
  const items = Array.from(root.value.querySelectorAll('[data-depth]'), (el) => ({
    el,
    depth: Number(el.dataset.depth),
  }))
  const target = { x: 0, y: 0 }
  const current = { x: 0, y: 0 }
  let inView = false
  let stopMove = null
  let frame = 0

  function render() {
    current.x += (target.x - current.x) * 0.08
    current.y += (target.y - current.y) * 0.08
    const settled = Math.abs(target.x - current.x) < 0.001 && Math.abs(target.y - current.y) < 0.001
    if (settled) {
      current.x = target.x
      current.y = target.y
    }
    items.forEach(({ el, depth }) => {
      el.style.translate = `${current.x * depth}px ${current.y * depth}px`
    })
    frame = settled ? 0 : requestAnimationFrame(render)
  }

  function move(event) {
    target.x = (event.clientX / window.innerWidth) * 2 - 1
    target.y = (event.clientY / window.innerHeight) * 2 - 1
    if (!frame) frame = requestAnimationFrame(render)
  }

  const observer = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting === inView) return
    inView = entry.isIntersecting
    if (inView) stopMove = onPointerMove(move)
    else {
      stopMove?.()
      stopMove = null
    }
  })
  observer.observe(root.value)

  return () => {
    observer.disconnect()
    stopMove?.()
    cancelAnimationFrame(frame)
    items.forEach(({ el }) => {
      el.style.translate = ''
    })
  }
}

onMounted(() => {
  unwatch = watchPointerEnabled((on) => {
    stop?.()
    stop = on ? startParallax() : null
  })
})

onBeforeUnmount(() => {
  unwatch?.()
  stop?.()
})

useSectionAnimation(root, (mm) => {
  mm.add(MOTION, () => {
    gsap.from('[data-char]', {
      yPercent: 110,
      opacity: 0,
      filter: 'blur(14px)',
      duration: 1.2,
      ease: 'power4.out',
      stagger: 0.035,
      delay: 0.15,
    })
    gsap.from('[data-hero-sub]', { opacity: 0, y: 24, duration: 1, delay: 0.9, ease: 'power3.out' })
    gsap.from('[data-card]', {
      opacity: 0,
      scale: 0.8,
      duration: 1.2,
      ease: 'power3.out',
      stagger: 0.12,
      delay: 0.3,
    })

    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: root.value,
        start: 'top top',
        end: '+=100%',
        pin: true,
        scrub: 0.6,
      },
    })
    tl.to('[data-title]', { scale: 0.7, opacity: 0, yPercent: -20 }, 0)
      .to('[data-hero-sub]', { opacity: 0, y: -30 }, 0)
      .to(
        '[data-fly]',
        {
          x: (i, el) => Number(el.dataset.x) * 60 + 'vw',
          y: (i, el) => Number(el.dataset.y) * 60 + 'vh',
          rotation: (i, el) => Number(el.dataset.x) * 18,
          opacity: 0,
        },
        0,
      )
      .fromTo(
        '[data-main]',
        { clipPath: 'inset(54% 10% 8% 52% round 20px)', scale: 1.25 },
        { clipPath: 'inset(0% 0% 0% 0% round 0px)', scale: 1 },
        0,
      )
  })
})
</script>

<template>
  <section
    ref="root"
    aria-labelledby="hero-title"
    class="relative flex h-screen min-h-[600px] items-center justify-center overflow-hidden"
  >
    <div class="glow top-[10%] left-[5%] h-[40rem] w-[40rem]" aria-hidden="true"></div>
    <div class="glow glow-pink right-[0%] bottom-[0%] h-[30rem] w-[30rem]" aria-hidden="true"></div>

    <div class="absolute inset-0 z-10" data-card>
      <img
        data-main
        :src="heroImages.main.src"
        :width="heroImages.main.width"
        :height="heroImages.main.height"
        :alt="heroImages.main.alt"
        loading="eager"
        fetchpriority="high"
        decoding="async"
        class="hero-main h-full w-full object-cover"
      />
    </div>

    <div
      data-fly
      data-x="-1"
      data-y="-1"
      class="absolute top-[14%] left-[4%] z-10 w-[30vw] max-w-56 md:top-[12%] md:left-[8%]"
    >
      <div data-card class="-rotate-6">
        <div data-depth="14">
          <div
            class="drift-a overflow-hidden rounded-2xl border border-primary/50 shadow-2xl shadow-primary/20"
          >
            <img
              :src="heroImages.roses.src"
              :width="heroImages.roses.width"
              :height="heroImages.roses.height"
              :alt="heroImages.roses.alt"
              loading="eager"
              decoding="async"
              class="block aspect-[9/16] w-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
    <div
      data-fly
      data-x="1"
      data-y="-1"
      class="absolute top-[8%] right-[4%] z-10 w-[28vw] max-w-52 md:top-[10%] md:right-[10%]"
    >
      <div data-card class="rotate-6">
        <div data-depth="22">
          <div
            class="drift-b overflow-hidden rounded-2xl border border-primary/50 shadow-2xl shadow-primary/20"
          >
            <img
              :src="heroImages.sabre.src"
              :width="heroImages.sabre.width"
              :height="heroImages.sabre.height"
              :alt="heroImages.sabre.alt"
              loading="eager"
              decoding="async"
              class="block aspect-[9/16] w-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
    <div
      data-fly
      data-x="-1"
      data-y="1"
      class="absolute bottom-[6%] left-[6%] z-10 w-[44vw] max-w-72 md:bottom-[8%] md:left-[14%]"
    >
      <div data-card class="rotate-3">
        <div data-depth="30">
          <div
            class="drift-b overflow-hidden rounded-2xl border border-primary/50 shadow-2xl shadow-primary/20"
          >
            <img
              :src="heroImages.motos.src"
              :width="heroImages.motos.width"
              :height="heroImages.motos.height"
              :alt="heroImages.motos.alt"
              loading="eager"
              decoding="async"
              class="block aspect-video w-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>

    <div data-title class="relative z-20 px-6 text-center">
      <h1
        id="hero-title"
        data-depth="-6"
        :aria-label="profile.name"
        class="font-display text-[clamp(3.25rem,13vw,13rem)] leading-[0.88] font-extrabold tracking-tighter text-fg drop-shadow-[0_4px_30px_rgba(7,5,26,0.8)]"
      >
        <span aria-hidden="true">
          <span v-for="(word, w) in words" :key="w" class="block md:inline-block md:px-[0.12em]">
            <span class="inline-block overflow-hidden pb-[0.08em] align-bottom">
              <span v-for="(char, c) in word" :key="c" data-char class="inline-block">{{
                char
              }}</span>
            </span>
          </span>
        </span>
      </h1>
      <p
        data-hero-sub
        class="mx-auto mt-6 max-w-md text-lg text-fg drop-shadow-[0_2px_12px_rgba(7,5,26,0.9)] md:text-xl"
      >
        {{ profile.subtitle }}
      </p>
    </div>
  </section>
</template>
