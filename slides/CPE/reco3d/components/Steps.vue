<script setup lang="ts">
// Stacks several images (png/svg) in the same place and shows one per click.
// The slide needs `clicks: N` in its frontmatter (N = srcs.length - 1 at least).
import { computed } from 'vue'
import { useSlideContext } from '@slidev/client'

const props = defineProps<{ srcs: string[]; width?: string }>()
const { $clicks } = useSlideContext()
const base = import.meta.env.BASE_URL
const idx = computed(() => Math.min($clicks.value, props.srcs.length - 1))
const url = (s: string) => (s.startsWith('/') ? base + s.slice(1) : s)
</script>

<template>
  <div class="steps" :style="{ width: width || '100%' }">
    <img
      v-for="(s, i) in srcs"
      :key="i"
      :src="url(s)"
      :style="{ visibility: i === idx ? 'visible' : 'hidden', gridArea: '1/1' }"
    />
  </div>
</template>

<style scoped>
.steps {
  display: grid;
  margin: 0 auto;
}
.steps img {
  width: 100%;
  object-fit: contain;
}
</style>
