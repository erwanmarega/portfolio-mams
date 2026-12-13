<script setup>
import { onBeforeUnmount, onMounted } from 'vue'
import AppHeader from './components/layout/AppHeader.vue'
import AppFooter from './components/layout/AppFooter.vue'
import CursorFollower from './components/ui/CursorFollower.vue'
import SpotlightLayer from './components/ui/SpotlightLayer.vue'
import { useSmoothScroll } from './composables/useSmoothScroll'
import { ScrollTrigger } from './composables/gsapSetup'

const smooth = useSmoothScroll()

function refresh() {
  ScrollTrigger.refresh()
}

onMounted(() => {
  smooth.init()
  window.addEventListener('load', refresh)
  document.fonts?.ready.then(refresh)
})

onBeforeUnmount(() => {
  window.removeEventListener('load', refresh)
  smooth.destroy()
})
</script>

<template>
  <div class="relative isolate flex min-h-screen flex-col bg-night text-fg">
    <a
      href="#main-content"
      class="fixed top-3 left-3 z-[100] -translate-y-20 rounded-full bg-primary px-5 py-2 text-sm font-medium text-white transition-transform focus:translate-y-0"
    >
      Aller au contenu
    </a>
    <SpotlightLayer />
    <AppHeader />
    <main id="main-content" tabindex="-1" class="flex-1 outline-none">
      <RouterView />
    </main>
    <AppFooter />
    <div class="grain" aria-hidden="true"></div>
    <CursorFollower />
  </div>
</template>
