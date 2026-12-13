<script setup>
import { computed, ref } from 'vue'
import PhotoItem from './PhotoItem.vue'
import PhotoSeriesHeading from './PhotoSeriesHeading.vue'
import { MOTION, gsap, useSectionAnimation } from '../../composables/gsapSetup'

const props = defineProps({
  title: { type: String, required: true },
  intro: { type: String, default: '' },
  images: { type: Array, required: true },
  offset: { type: Number, default: 0 },
})

const emit = defineEmits(['open'])

const root = ref(null)
const lead = computed(() => props.images[0])
const rest = computed(() => props.images.slice(1))
const restClasses = (image) => (image.height > image.width ? 'w-4/5 sm:w-3/5 md:ml-auto' : '')

useSectionAnimation(root, (mm) => {
  mm.add(MOTION, () => {
    gsap.utils.toArray('[data-showcase-clip]', root.value).forEach((item) => {
      gsap.fromTo(
        item,
        { clipPath: 'inset(0% 0% 100% 0%)', scale: 1.1 },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          scale: 1,
          duration: 1.4,
          ease: 'power4.out',
          scrollTrigger: { trigger: item, start: 'top 85%', once: true },
        },
      )
    })
  })
})
</script>

<template>
  <div ref="root" class="relative mx-auto max-w-7xl px-6 md:px-10">
    <div class="glow top-1/4 -right-40 h-[36rem] w-[36rem] opacity-70" aria-hidden="true"></div>
    <PhotoSeriesHeading :title="title" :intro="intro" />
    <div class="relative grid grid-cols-12 gap-x-4 gap-y-10 md:items-start md:gap-x-10">
      <div
        class="col-span-12 sm:col-span-8 sm:col-start-3 md:sticky md:top-24 md:col-span-5 md:col-start-1"
      >
        <div
          class="mx-auto md:h-[calc(100svh-8rem)] md:max-h-[56rem]"
          :style="{ aspectRatio: `${lead.width} / ${lead.height}` }"
        >
          <PhotoItem
            :image="lead"
            fit="cover"
            data-showcase-clip
            @open="emit('open', offset, $event)"
          />
        </div>
      </div>
      <ul class="col-span-12 flex flex-col gap-10 md:col-span-7 md:gap-24 md:pt-24">
        <li v-for="(image, i) in rest" :key="image.src" :class="restClasses(image)">
          <PhotoItem
            :image="image"
            data-showcase-clip
            @open="emit('open', offset + 1 + i, $event)"
          />
        </li>
      </ul>
    </div>
  </div>
</template>
