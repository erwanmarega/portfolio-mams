<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { gsap } from '../../composables/gsapSetup'
import { onPointerMove, watchPointerEnabled } from '../../composables/pointer'

const INTERACTIVE = 'a, button, [data-cursor]'

const enabled = ref(false)
const root = ref(null)
const dot = ref(null)
const ring = ref(null)
const ringBody = ref(null)
const label = ref('')

let unwatch = null
let stop = null

function start() {
  const dotX = gsap.quickTo(dot.value, 'x', { duration: 0.08, ease: 'power3.out' })
  const dotY = gsap.quickTo(dot.value, 'y', { duration: 0.08, ease: 'power3.out' })
  const ringX = gsap.quickTo(ring.value, 'x', { duration: 0.35, ease: 'power3.out' })
  const ringY = gsap.quickTo(ring.value, 'y', { duration: 0.35, ease: 'power3.out' })

  let moved = false
  let outside = false
  let dialogOpen = false
  let lastTarget = null
  let host = null

  function applyVisibility() {
    const visible = moved && !outside && !dialogOpen
    gsap.to(root.value, { opacity: visible ? 1 : 0, duration: 0.25, overwrite: true })
  }

  function setHost(next) {
    if (next === host) return
    host = next
    const text = next?.dataset.cursor ?? ''
    label.value = text
    gsap.to(ringBody.value, {
      scale: next ? 2.2 : 1,
      backgroundColor: next ? 'rgb(124 58 237 / 0.15)' : 'rgb(124 58 237 / 0)',
      duration: 0.3,
      ease: 'power3.out',
      overwrite: true,
    })
    gsap.to(dot.value, { scale: text ? 0 : 1, duration: 0.2, overwrite: 'auto' })
  }

  function move(event) {
    if (!moved) {
      gsap.set([dot.value, ring.value], { x: event.clientX, y: event.clientY })
      moved = true
      applyVisibility()
    }
    if (outside) {
      outside = false
      applyVisibility()
    }
    dotX(event.clientX)
    dotY(event.clientY)
    ringX(event.clientX)
    ringY(event.clientY)
    if (event.target !== lastTarget) {
      lastTarget = event.target
      setHost(event.target instanceof Element ? event.target.closest(INTERACTIVE) : null)
    }
  }

  function leave() {
    outside = true
    applyVisibility()
  }

  function checkDialogs() {
    const open = Boolean(document.querySelector('dialog[open]'))
    if (open === dialogOpen) return
    dialogOpen = open
    applyVisibility()
  }

  const stopMove = onPointerMove(move)
  const observer = new MutationObserver(checkDialogs)
  observer.observe(document.body, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ['open'],
  })
  document.documentElement.addEventListener('pointerleave', leave)
  checkDialogs()

  return () => {
    stopMove()
    observer.disconnect()
    document.documentElement.removeEventListener('pointerleave', leave)
    gsap.killTweensOf([root.value, dot.value, ring.value, ringBody.value])
    label.value = ''
  }
}

onMounted(() => {
  unwatch = watchPointerEnabled(async (on) => {
    stop?.()
    stop = null
    enabled.value = on
    await nextTick()
    if (on && root.value) stop = start()
  })
})

onBeforeUnmount(() => {
  unwatch?.()
  stop?.()
})
</script>

<template>
  <div
    v-if="enabled"
    ref="root"
    class="pointer-events-none fixed inset-0 z-[70] opacity-0"
    aria-hidden="true"
  >
    <div ref="ring" class="absolute top-0 left-0 -mt-[18px] -ml-[18px] h-9 w-9">
      <div
        ref="ringBody"
        class="h-full w-full rounded-full border border-primary-soft"
        style="background-color: rgb(124 58 237 / 0)"
      ></div>
      <span
        class="absolute inset-0 flex items-center justify-center text-[10px] font-medium tracking-wide text-fg uppercase"
        >{{ label }}</span
      >
    </div>
    <div
      ref="dot"
      class="absolute top-0 left-0 -mt-1 -ml-1 h-2 w-2 rounded-full bg-primary-soft"
    ></div>
  </div>
</template>
