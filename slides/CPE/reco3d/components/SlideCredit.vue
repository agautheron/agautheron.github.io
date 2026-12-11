<script setup lang="ts">
defineProps<{ kind?: 'slide' | 'image' }>()
</script>

<template>
  <div class="credit">
    {{ kind === 'image' ? 'Image credit' : 'Slide credit' }}: <slot />
  </div>
</template>

<style scoped>
.credit {
  position: absolute;
  right: 4px;
  top: 12%;
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  font-size: 9px;
  color: gray;
}
</style>
