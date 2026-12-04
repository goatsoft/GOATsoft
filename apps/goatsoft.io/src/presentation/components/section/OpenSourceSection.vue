<script setup lang="ts">
import { motion } from 'motion-v'
import { AuroraBackground } from '@goatsoft/aurora-vue'
import opensourceDark from '@/presentation/assets/aurora/opensource-dark.aurora'
import opensourceLight from '@/presentation/assets/aurora/opensource-light.aurora'

const { organisation, appearance } = useBrand()
const { reveal } = useMotionPresets()
const bgSrc = computed(() => (appearance.value === 'dark' ? opensourceDark : opensourceLight))

const doors = [
  { label: 'Repositories', detail: 'Read the source, fork it, build it.', href: organisation.githubUrl, icon: 'repo' },
  { label: 'Discussions', detail: 'Ask questions and share what you are building.', href: `https://github.com/orgs/${organisation.githubHandle}/discussions`, icon: 'talk' },
  { label: 'YouTube', detail: 'Game trailers, devlogs and live demos.', href: organisation.youtubeUrl, icon: 'youtube' },
] as const
</script>

<template>
  <section id="open-source" class="relative scroll-mt-24 py-24 sm:py-32">
    <div class="mx-auto max-w-6xl px-6">
      <motion.div class="glass relative overflow-hidden rounded-3xl p-6 shadow-ink sm:p-14" v-bind="reveal()">
        <div class="pointer-events-none absolute inset-0 -z-10 opacity-55 dark:opacity-70" aria-hidden="true">
          <AuroraBackground :src="bgSrc" />
        </div>

        <div class="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <p class="text-eyebrow">Open source</p>
            <h2 class="text-section-heading mt-4">Everything is on GitHub.</h2>
            <p class="mt-5 max-w-xl text-pretty text-lg text-muted-foreground">
              Code, decisions and roadmaps live in public repositories under the {{ organisation.name }} organisation. Star a project, open an issue, or send a pull request: that is how things get built here.
            </p>
            <div class="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button variant="default" size="lg" as="a" :href="organisation.githubUrl" target="_blank" rel="noopener" class="shadow-none hover:shadow-none">
                <Icon name="simple-icons:github" class="size-5" /> github.com/{{ organisation.githubHandle }}
              </Button>
              <Button variant="glass" size="lg" as="a" href="#contact" class="border-0">
                <Icon name="hugeicons:mail-01" /> Contact us
              </Button>
            </div>
          </div>

          <ul class="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <motion.li v-for="(door, i) in doors" :key="door.label" v-bind="reveal(0.1 + i * 0.06)">
              <a
                :href="door.href" target="_blank" rel="noopener"
                class="group flex items-center gap-4 rounded-2xl p-4 ring-hair transition-colors hover:glass-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
              >
                <span class="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary [&_svg]:size-5">
                  <Icon name="hugeicons:git-fork" v-if="door.icon === 'repo'" aria-hidden="true" />
                  <Icon name="simple-icons:youtube" v-else-if="door.icon === 'youtube'" aria-hidden="true" />
                  <Icon name="hugeicons:sparkles" v-else aria-hidden="true" />
                </span>
                <span class="min-w-0 flex-1">
                  <span class="block font-semibold">{{ door.label }}</span>
                  <span class="block text-sm text-muted-foreground">{{ door.detail }}</span>
                </span>
                <Icon name="hugeicons:arrow-up-right-01" class="size-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground" aria-hidden="true" />
              </a>
            </motion.li>
          </ul>
        </div>
      </motion.div>
    </div>
  </section>
</template>
