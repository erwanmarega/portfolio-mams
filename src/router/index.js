import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import { useSmoothScroll } from '../composables/useSmoothScroll'
import { ScrollTrigger } from '../composables/gsapSetup'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', name: 'home', component: HomeView },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('../views/NotFoundView.vue'),
    },
  ],
  scrollBehavior(to, from, saved) {
    const { scrollTo } = useSmoothScroll()
    const firstLoad = from.name === undefined
    const samePage = !firstLoad && from.name === to.name
    return new Promise((resolve) => {
      setTimeout(
        () => {
          try {
            ScrollTrigger.refresh()
            if (saved) {
              window.scrollTo(saved.left, saved.top)
            } else if (to.hash) {
              scrollTo(to.hash, { immediate: !samePage })
            } else {
              scrollTo(0, { immediate: true })
            }
          } finally {
            resolve(false)
          }
        },
        firstLoad || !samePage ? 150 : 0,
      )
    })
  },
})

export default router
