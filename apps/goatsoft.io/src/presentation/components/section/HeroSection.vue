<script setup lang="ts">
import { motion } from 'motion-v'
import { AuroraBackground } from '@goatsoft/aurora-vue'
import heroDark from '@/presentation/assets/aurora/hero-dark.aurora'
import heroLight from '@/presentation/assets/aurora/hero-light.aurora'

const { organisation, appearance } = useBrand()
const { touch, ease, reduced } = useMotionPresets()

const isLight = computed(() => appearance.value === 'light')
const heroSrc = computed(() => (isLight.value ? heroLight : heroDark))

// Parallax: the copy rises and fades a little faster than the aurora sky behind it.
const scrollY = touch ? useMotionValue(0) : useScroll().scrollY
const copyY = useTransform(scrollY, [0, 700], [0, -80])
const copyOpacity = useTransform(scrollY, [0, 520], [1, 0])
const skyY = useTransform(scrollY, [0, 900], [0, 120])

const words = organisation.headline.split(' ')

const hidden = { opacity: 0, y: 24, filter: 'blur(8px)' }
function step(delay: number, duration = 0.85) {
  return {
    initial: reduced.value ? false : hidden,
    animate: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration, delay, ease } },
  }
}
</script>

<template>
  <section class="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden pb-20 pt-32 sm:justify-center sm:pb-24">
    <motion.div class="pointer-events-none absolute inset-0 -z-20" :style="touch ? undefined : { y: skyY }" aria-hidden="true">
      <AuroraBackground :src="heroSrc" />
    </motion.div>

    <!-- Soft veil for typography legibility across the alpine sky and peaks (stronger at bottom on mobile). -->
    <div
      class="pointer-events-none absolute inset-0 -z-10"
      :class="isLight ? 'bg-[linear-gradient(to_bottom,rgba(246,247,251,0.18)_0%,rgba(246,247,251,0.55)_52%,rgba(246,247,251,0.86)_82%,var(--background)_100%)] sm:bg-[linear-gradient(to_bottom,transparent_45%,rgba(246,247,251,0.58)_78%,var(--background)_100%)]' : 'bg-[linear-gradient(to_bottom,rgba(10,11,20,0.28)_0%,rgba(10,11,20,0.58)_55%,var(--background)_100%)]'"
      aria-hidden="true"
    />

    <motion.div class="mx-auto w-full max-w-6xl px-6" :style="touch ? undefined : { y: copyY, opacity: copyOpacity }">
      <motion.p class="text-eyebrow" v-bind="step(0, 0.65)">
        {{ organisation.tagline }}
      </motion.p>

      <h1 class="text-display mt-6 max-w-4xl text-5xl sm:text-7xl md:text-8xl [text-shadow:0_2px_30px_var(--shadow-ink)]">
        <motion.span
          v-for="(word, i) in words" :key="word"
          class="mr-[0.22em] inline-block"
          :class="i === words.length - 1 ? 'mr-0' : ''"
          :initial="reduced ? false : { opacity: 0, y: 36, rotateX: -30, filter: 'blur(10px)' }"
          :animate="{ opacity: 1, y: 0, rotateX: 0, filter: 'blur(0px)', transition: { duration: 0.9, delay: 0.15 + i * 0.12, ease } }"
        >{{ word }}</motion.span>
      </h1>

      <motion.p class="mt-6 max-w-2xl text-pretty text-base text-foreground/85 sm:mt-7 sm:text-xl" v-bind="step(0.65, 0.85)">
        {{ organisation.mission }}
      </motion.p>

      <motion.div class="mt-8 flex flex-col items-stretch gap-3 sm:mt-9 sm:flex-row sm:items-center" v-bind="step(0.95, 0.75)">
        <Button variant="default" size="xl" as="a" href="#projects" class="w-full sm:w-auto">
          <Icon name="hugeicons:mountain" /> See our work
        </Button>
        <div class="grid grid-cols-2 gap-3 sm:flex">
          <Button variant="glass" size="xl" as="a" :href="organisation.githubUrl" target="_blank" rel="noopener" class="w-full border-0 sm:w-auto">
            <Icon name="simple-icons:github" class="size-5" /> GitHub
          </Button>
          <Button variant="glass" size="xl" as="a" :href="organisation.youtubeUrl" target="_blank" rel="noopener" class="w-full border-0 sm:w-auto">
            <Icon name="simple-icons:youtube" class="size-5" /> YouTube
          </Button>
        </div>
      </motion.div>
    </motion.div>

    <motion.a
      href="#projects" aria-label="Scroll to projects"
      class="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-muted-foreground sm:flex"
      :initial="reduced ? false : { opacity: 0 }" :animate="{ opacity: 1, transition: { delay: 1.35, duration: 0.8 } }"
    >
      <span class="text-eyebrow">Scroll</span>
      <span class="relative block h-10 w-6 rounded-full ring-hair">
        <span class="absolute left-1/2 top-2 size-1.5 -translate-x-1/2 animate-scroll-cue rounded-full bg-current" />
      </span>
    </motion.a>
  </section>
</template>
