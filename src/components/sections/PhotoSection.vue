<script setup>
import { computed, ref } from 'vue'
import SectionHeading from '../ui/SectionHeading.vue'
import PhotoLightbox from '../ui/PhotoLightbox.vue'
import PhotoTrack from '../ui/PhotoTrack.vue'
import PhotoShowcase from '../ui/PhotoShowcase.vue'
import PhotoGrid from '../ui/PhotoGrid.vue'
import PhotoStagger from '../ui/PhotoStagger.vue'
import { photoSeries } from '../../data/portfolio'

const lightbox = ref(null)

const order = ['portraits', 'studio', 'tournages', 'nuit', 'mer', 'objets']
const allImages = computed(() => order.flatMap((key) => photoSeries[key].images))
const offsets = {}
let total = 0
for (const key of order) {
  offsets[key] = total
  total += photoSeries[key].images.length
}

const grids = {
  tournages: {
    classes: [
      'col-span-12 md:col-span-8',
      'col-span-12 md:col-span-4 md:col-start-9 md:mt-32',
      'col-span-12 sm:col-span-8 sm:col-start-3 md:col-span-5 md:col-start-5',
    ],
    speeds: [-4, 4, -3],
  },
  nuit: {
    classes: [
      'col-span-12 sm:col-span-6 md:col-span-5',
      'col-span-12 sm:col-span-6 md:col-span-4 md:col-start-8 md:mt-40',
      'col-span-12 md:col-span-9 md:col-start-2 md:mt-24',
    ],
    speeds: [-5, 5, -4],
  },
  mer: {
    classes: [
      'col-span-12 md:col-span-7',
      'col-span-12 md:col-span-5 md:mt-32',
      'col-span-12 sm:col-span-8 sm:col-start-3 md:col-span-4 md:col-start-2',
      'col-span-12 md:col-span-7 md:col-start-6 md:mt-40',
    ],
    speeds: [-4, 4, -3, 3],
  },
}

function openAt(index, event) {
  lightbox.value.open(index, event.currentTarget)
}
</script>

<template>
  <section
    id="photo"
    aria-labelledby="photo-title"
    class="relative overflow-x-clip pt-28 pb-28 md:pt-40 md:pb-40"
  >
    <div class="glow top-40 -left-40 h-[40rem] w-[40rem]" aria-hidden="true"></div>
    <div class="relative mx-auto max-w-7xl px-6 md:px-10">
      <SectionHeading id="photo-title" number="01" title="Photo" />
    </div>

    <PhotoTrack v-bind="photoSeries.portraits" :offset="offsets.portraits" @open="openAt" />

    <div class="mt-24 md:mt-40">
      <PhotoShowcase v-bind="photoSeries.studio" :offset="offsets.studio" @open="openAt" />
    </div>

    <div class="mt-24 md:mt-40">
      <PhotoGrid
        v-bind="{ ...photoSeries.tournages, ...grids.tournages }"
        :offset="offsets.tournages"
        @open="openAt"
      />
    </div>

    <div class="mt-24 md:mt-40">
      <PhotoGrid
        v-bind="{ ...photoSeries.nuit, ...grids.nuit }"
        :offset="offsets.nuit"
        glow
        @open="openAt"
      />
    </div>

    <div class="mt-24 md:mt-40">
      <PhotoGrid
        v-bind="{ ...photoSeries.mer, ...grids.mer }"
        :offset="offsets.mer"
        @open="openAt"
      />
    </div>

    <div class="mt-24 md:mt-40">
      <PhotoStagger v-bind="photoSeries.objets" :offset="offsets.objets" @open="openAt" />
    </div>

    <PhotoLightbox ref="lightbox" :images="allImages" />
  </section>
</template>
