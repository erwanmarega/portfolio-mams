<script setup>
import { computed } from 'vue'
import { profile } from '../../data/portfolio'

const year = computed(() => new Date().getFullYear())
</script>

<template>
  <footer class="relative border-t border-line">
    <div class="mx-auto max-w-7xl px-6 py-8 text-sm text-muted md:px-10">
      <p>&copy; {{ year }} {{ profile.name }}</p>
    </div>
  </footer>
</template>
