<script setup lang="ts">
import { motion } from 'motion-v'
import { AuroraBackground } from '@goatsoft/aurora-vue'
import { ROBLOX_SHOWCASE, type RobloxGame } from '@/domain/roblox/RobloxShowcase.ts'
import robloxDark from '@/presentation/assets/aurora/roblox-dark.aurora'
import robloxLight from '@/presentation/assets/aurora/roblox-light.aurora'
import lucyHead from '@/presentation/assets/roblox/lucy-head.webp'
import turfHeistIcon from '@/presentation/assets/roblox/turfheist-icon.png'
import turfHeistThumb from '@/presentation/assets/roblox/turfheist-thumbnail.png'
import danceLabIcon from '@/presentation/assets/roblox/dancelab-icon.png'
import danceLabThumb from '@/presentation/assets/roblox/dancelab-thumbnail.jpg'

const { appearance } = useBrand()
const { reveal, touch } = useMotionPresets()

const bgSrc = computed(() => (appearance.value === 'dark' ? robloxDark : robloxLight))
const { framework, games } = ROBLOX_SHOWCASE

const gameMedia: Record<RobloxGame['slug'], { icon: string; thumb: string }> = {
  'turf-heist': { icon: turfHeistIcon, thumb: turfHeistThumb },
  'dance-lab': { icon: danceLabIcon, thumb: danceLabThumb },
}
</script>

<template>
  <section id="roblox" class="relative isolate scroll-mt-24 py-24 sm:py-32">
    <!-- Full-section sticky viewport canvas: covers all of #roblox while keeping 100svh proportions -->
    <div
      class="pointer-events-none absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,transparent,#000_12%,#000_88%,transparent)]"
      aria-hidden="true"
    >
      <div class="sticky top-0 h-[100svh] w-full overflow-hidden">
        <AuroraBackground :src="bgSrc" />
        <div class="absolute inset-0 bg-background/30 dark:bg-background/35" />
      </div>
    </div>

    <div class="mx-auto max-w-6xl px-6">
      <SectionHeading
        :eyebrow="ROBLOX_SHOWCASE.eyebrow"
        :title="ROBLOX_SHOWCASE.title"
        :lead="ROBLOX_SHOWCASE.lead"
      />

      <!-- Featured framework card: Lucy -->
      <motion.article
        class="glass relative mt-10 overflow-hidden rounded-3xl p-6 shadow-ink sm:mt-14 sm:p-10"
        v-bind="reveal(0.05)"
      >

        <div class="grid items-center gap-8 md:grid-cols-[auto_1fr]">
          <div class="flex items-center justify-center">
            <div class="relative size-28 overflow-hidden rounded-2xl bg-background/40 p-2 ring-hair sm:size-36">
              <img :src="lucyHead" alt="Lucy mascot" class="size-full object-contain" loading="lazy" />
            </div>
          </div>

          <div>
            <div class="flex flex-wrap items-center gap-2.5">
              <span class="rounded-full bg-foreground/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-foreground ring-hair">
                Open-source framework
              </span>
              <span class="font-mono text-xs text-muted-foreground">Luau / Roblox</span>
            </div>

            <h3 class="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">{{ framework.name }}</h3>
            <p class="mt-1 text-sm font-medium text-muted-foreground">{{ framework.tagline }}</p>
            <p class="mt-4 max-w-2xl text-pretty text-base text-muted-foreground">{{ framework.description }}</p>

            <ul class="mt-5 flex flex-wrap gap-2" aria-label="Lucy highlights">
              <li
                v-for="item in framework.highlights"
                :key="item"
                class="rounded-full px-3 py-1 font-mono text-xs text-muted-foreground ring-hair"
              >
                {{ item }}
              </li>
            </ul>

            <div class="mt-7 flex flex-wrap gap-3">
              <Button as="a" :href="framework.docsUrl" target="_blank" rel="noopener" size="default">
                <Icon name="hugeicons:arrow-up-right-01" /> Explore Lucy
              </Button>
              <Button as="a" :href="framework.repoUrl" target="_blank" rel="noopener" variant="glass" size="default" class="border-0">
                <Icon name="simple-icons:github" class="size-4" /> GitHub
              </Button>
              <Button as="a" :href="framework.pesdeUrl" target="_blank" rel="noopener" variant="outline" size="default">
                pesde
              </Button>
              <Button as="a" :href="framework.forestUrl" target="_blank" rel="noopener" variant="outline" size="default">
                Forest
              </Button>
            </div>
          </div>
        </div>
      </motion.article>

      <!-- Playable Roblox games: Turf Heist & Dance Lab -->
      <div class="mt-6 grid gap-6 md:grid-cols-2">
        <motion.article
          v-for="(game, i) in games"
          :key="game.slug"
          class="group glass relative flex flex-col overflow-hidden rounded-2xl shadow-ink transition-shadow duration-500"
          v-bind="reveal(0.12 + i * 0.08)"
          :while-hover="touch ? undefined : { y: -6 }"
          :transition="{ type: 'spring', stiffness: 260, damping: 24 }"
        >
          <div class="relative aspect-[16/9] w-full overflow-hidden border-b border-border/60 bg-muted">
            <img
              :src="gameMedia[game.slug].thumb"
              :alt="`${game.name} screenshot`"
              class="size-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div class="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(10,11,20,0.75)_0%,transparent_55%)]" aria-hidden="true" />
            <span class="absolute right-3 top-3 rounded-full bg-background/75 px-2.5 py-1 font-mono text-[11px] text-foreground backdrop-blur-md ring-hair">
              {{ game.genre }}
            </span>
          </div>

          <div class="flex flex-1 flex-col p-6 sm:p-7">
            <div class="flex items-center gap-3.5">
              <img
                :src="gameMedia[game.slug].icon"
                :alt="`${game.name} icon`"
                class="size-12 shrink-0 rounded-xl object-cover ring-hair"
                loading="lazy"
              />
              <div class="min-w-0">
                <h3 class="truncate text-xl font-semibold tracking-tight">{{ game.name }}</h3>
                <p class="truncate text-sm text-muted-foreground">{{ game.tagline }}</p>
              </div>
            </div>

            <p class="mt-4 text-pretty text-sm text-muted-foreground">{{ game.description }}</p>

            <ul class="mt-4 flex flex-wrap gap-1.5" :aria-label="`${game.name} features`">
              <li
                v-for="tag in game.tags"
                :key="tag"
                class="rounded-full px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground ring-hair"
              >
                {{ tag }}
              </li>
            </ul>

            <div class="mt-auto pt-6">
              <Button as="a" :href="game.playUrl" target="_blank" rel="noopener" size="sm" class="w-full sm:w-auto">
                <Icon name="simple-icons:roblox" class="size-4" /> Play on Roblox
              </Button>
            </div>
          </div>
        </motion.article>
      </div>
    </div>
  </section>
</template>
