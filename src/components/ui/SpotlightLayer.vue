<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { onPointerMove, watchPointerEnabled } from '../../composables/pointer'

const enabled = ref(false)
const layer = ref(null)

let unwatch = null
let stop = null

function start() {
  const el = layer.value
  let x = window.innerWidth / 2
  let y = window.innerHeight / 2
  let frame = 0

  function apply() {
    frame = 0
    el.style.setProperty('--mx', `${x}px`)
    el.style.setProperty('--my', `${y}px`)
  }

  function move(event) {
    x = event.clientX
    y = event.clientY
    el.style.opacity = '1'
    if (!frame) frame = requestAnimationFrame(apply)
  }

  function leave() {
    el.style.opacity = '0'
  }

  apply()
  const stopMove = onPointerMove(move)
  document.documentElement.addEventListener('pointerleave', leave)

  return () => {
    stopMove()
    cancelAnimationFrame(frame)
    document.documentElement.removeEventListener('pointerleave', leave)
  }
}

onMounted(() => {
  unwatch = watchPointerEnabled(async (on) => {
    stop?.()
    stop = null
    enabled.value = on
    await nextTick()
    if (on && layer.value) stop = start()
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
    ref="layer"
    class="spotlight pointer-events-none fixed inset-0 -z-10 opacity-0 transition-opacity duration-500"
    aria-hidden="true"
  ></div>
</template>
