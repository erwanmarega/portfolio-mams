<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { navLinks, profile } from '../../data/portfolio'
import { useSmoothScroll } from '../../composables/useSmoothScroll'

const route = useRoute()
const smooth = useSmoothScroll()
const menuOpen = ref(false)
const scrolled = ref(false)
const hidden = ref(false)
const toggleButton = ref(null)
let lastY = 0

watch(() => route.fullPath, closeMenu)
watch(menuOpen, (open) => {
  if (open) {
    hidden.value = false
    smooth.stop()
  } else {
    smooth.start()
  }
})

function closeMenu() {
  menuOpen.value = false
}

function onScroll() {
  const y = Math.max(window.scrollY, 0)
  scrolled.value = y > 24
  if (!menuOpen.value) {
    if (y > lastY && y > 120) hidden.value = true
    else if (y < lastY) hidden.value = false
  }
  lastY = y
}

function onKeydown(event) {
  if (event.key === 'Escape' && menuOpen.value) {
    closeMenu()
    toggleButton.value?.focus()
  }
}

function onNavClick(event, hash) {
  closeMenu()
  if (route.name === 'home' && route.hash === hash) {
    event.preventDefault()
    smooth.scrollTo(hash)
  }
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKeydown)
  smooth.start()
})
</script>

<template>
  <div>
    <header
      class="fixed inset-x-0 top-0 z-50 border-b transition-[transform,background-color,border-color,backdrop-filter] duration-500 ease-out motion-reduce:transition-none"
      :class="[
        scrolled || menuOpen
          ? 'border-line bg-night/70 backdrop-blur-xl'
          : 'border-transparent bg-transparent',
        hidden ? '-translate-y-full' : 'translate-y-0',
      ]"
    >
      <div class="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-6 md:px-10">
        <RouterLink
          to="/"
          class="font-display text-lg font-semibold tracking-tight"
          @click="closeMenu"
        >
          {{ profile.name }}
        </RouterLink>

        <nav aria-label="Navigation principale" class="hidden md:block">
          <ul class="flex gap-8">
            <li v-for="link in navLinks" :key="link.hash">
              <RouterLink
                v-magnetic="0.2"
                :to="`/${link.hash}`"
                class="inline-block text-sm text-muted transition-colors hover:text-fg"
                @click="onNavClick($event, link.hash)"
              >
                {{ link.label }}
              </RouterLink>
            </li>
          </ul>
        </nav>

        <button
          ref="toggleButton"
          type="button"
          class="-mr-2 p-2 text-fg md:hidden"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          :aria-label="menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'"
          @click="menuOpen = !menuOpen"
        >
          <svg
            class="h-6 w-6"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            aria-hidden="true"
          >
            <path v-if="!menuOpen" d="M4 8h16M4 16h16" />
            <path v-else d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </header>

    <Transition
      enter-active-class="transition-opacity duration-300"
      leave-active-class="transition-opacity duration-200"
      enter-from-class="opacity-0"
      leave-to-class="opacity-0"
    >
      <nav
        v-show="menuOpen"
        id="mobile-menu"
        aria-label="Navigation mobile"
        class="fixed inset-0 z-40 flex flex-col justify-center bg-night/95 px-6 backdrop-blur-2xl md:hidden"
      >
        <div class="glow top-1/4 -right-1/4 h-[28rem] w-[28rem]" aria-hidden="true"></div>
        <ul class="relative flex flex-col gap-2">
          <li v-for="link in navLinks" :key="link.hash">
            <RouterLink
              :to="`/${link.hash}`"
              class="block py-2 font-display text-5xl font-semibold tracking-tighter text-fg"
              @click="onNavClick($event, link.hash)"
            >
              {{ link.label }}
            </RouterLink>
          </li>
        </ul>
      </nav>
    </Transition>
  </div>
</template>
