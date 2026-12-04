<script setup lang="ts">
import { motion } from 'motion-v'
import { AuroraBackground } from '@goatsoft/aurora-vue'
import aboutDark from '@/presentation/assets/aurora/about-dark.aurora'
import aboutLight from '@/presentation/assets/aurora/about-light.aurora'

const { organisation, appearance } = useBrand()
const { reveal } = useMotionPresets()
const bgSrc = computed(() => (appearance.value === 'dark' ? aboutDark : aboutLight))
</script>

<template>
  <section id="about" class="relative isolate scroll-mt-24 overflow-hidden py-24 sm:py-32">
    <div class="pointer-events-none absolute inset-0 -z-10 opacity-75 [mask-image:linear-gradient(to_bottom,transparent,#000_18%,#000_82%,transparent)]" aria-hidden="true">
      <AuroraBackground :src="bgSrc" />
    </div>

    <div class="mx-auto max-w-6xl px-6">
      <SectionHeading eyebrow="About" title="Software that moves with you, wherever you climb." :lead="organisation.mission" />

      <div class="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <motion.div
          v-for="(pillar, i) in organisation.pillars" :key="pillar.title"
          class="glass relative overflow-hidden rounded-2xl p-6 shadow-ink"
          v-bind="reveal(0.08 * i)"
        >
          <span class="inline-flex size-11 items-center justify-center rounded-xl bg-foreground/10 text-foreground ring-hair [&_svg]:size-5">
            <Icon name="hugeicons:shield-01" v-if="pillar.icon === 'shield'" aria-hidden="true" />
            <Icon name="hugeicons:cpu" v-else-if="pillar.icon === 'cpu'" aria-hidden="true" />
            <Icon name="hugeicons:source-code" v-else-if="pillar.icon === 'code'" aria-hidden="true" />
            <Icon name="hugeicons:mountain" v-else aria-hidden="true" />
          </span>
          <h3 class="mt-5 text-lg font-semibold tracking-tight">{{ pillar.title }}</h3>
          <p class="mt-2 text-pretty text-sm text-muted-foreground">{{ pillar.summary }}</p>
        </motion.div>
      </div>
    </div>
  </section>
</template>
