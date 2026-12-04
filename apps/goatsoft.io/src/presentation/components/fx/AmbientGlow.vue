<script setup lang="ts">
/**
 * Page background: a viewport-pinned @goatsoft/aurora background that adapts to
 * light and dark appearances. Sits behind everything; the hero paints over it.
 */
import { AuroraBackground } from '@goatsoft/aurora-vue'
import ambientDark from '@/presentation/assets/aurora/ambient-dark.aurora'
import ambientLight from '@/presentation/assets/aurora/ambient-light.aurora'

const { appearance } = useAppearance()
const src = computed(() => (appearance.value === 'dark' ? ambientDark : ambientLight))
</script>

<template>
  <div class="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
    <AuroraBackground :src="src" />
  </div>
</template>
