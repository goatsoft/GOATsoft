import type { Project, ProjectCuration } from '@/domain/project/Project.ts'
import type { ProjectRepository } from '@/domain/project/ProjectRepository.ts'

/**
 * Editorial catalogue. Two jobs:
 * 1. `CURATION` decorates whatever GitHub returns (tagline, accent, order, hidden).
 * 2. `SNAPSHOT` is the offline fallback when GitHub is unreachable or rate limited.
 * Keep the snapshot honest: it mirrors public repositories, never invents them. @see ADR 0006
 */
export const CURATION: readonly ProjectCuration[] = [
  {
    slug: 'GOAT',
    order: 1,
    featured: true,
    accent: 'violet',
    tagline: 'Private AI workspace for Mac',
    description: 'A native AI workspace for Mac. Connect local models to project files, tools and memory, with permissions you control.',
  },
  {
    slug: 'aurora',
    order: 2,
    accent: 'blue',
    tagline: 'Animated WebGPU backgrounds with CSS fallback',
    description: 'Give your site atmosphere. Design layered WebGPU backgrounds in Aurora Studio and drop them into any site with zero-JS first paint.',
  },
  {
    slug: 'lucy',
    order: 3,
    accent: 'violet',
    tagline: 'UI and app framework for Roblox',
    description: 'Themed components, reactive state, and Universal Styling for Roblox. Menus and HUDs that work across mouse, keyboard, gamepad and touch.',
  },
  {
    slug: 'SwiftHosts',
    order: 4,
    accent: 'indigo',
    tagline: 'Native macOS hosts file manager',
    description: 'A modern native macOS /etc/hosts file manager, built with Swift and SwiftUI.',
  },
  {
    slug: 'OKLabColorPicker',
    order: 5,
    accent: 'green',
    tagline: 'OKLab color picker for SwiftUI',
    description: 'Perceptually uniform OKLab & OKLCH color picker component for SwiftUI across macOS, iOS, visionOS, and watchOS. Built-in color harmonies and WCAG contrast evaluation.',
  },
  {
    slug: 'goatherd.dev',
    order: 6,
    accent: 'blue',
    tagline: 'GOAT documentation',
    description: 'GOAT documentation: getting started, practical guides and technical reference. Built from goatsoft/GOAT.',
  },
  { slug: 'goatsoft.github.io', hidden: true },
  { slug: '.github', hidden: true },
]

/** Only these repositories appear in the showcase, in this order. Everything else GitHub returns is ignored. */
export const SHOWN: readonly string[] = ['GOAT', 'aurora', 'lucy', 'SwiftHosts', 'OKLabColorPicker']

export const SNAPSHOT: readonly Project[] = [
  {
    slug: 'GOAT',
    name: 'GOAT',
    description: 'A native AI workspace for Mac. Connect local models to project files, tools and memory, with permissions you control.',
    repoUrl: 'https://github.com/goatsoft/GOAT',
    homepageUrl: 'https://goatapp.dev/',
    language: 'Swift',
    stars: 1,
    topics: [],
  },
  {
    slug: 'aurora',
    name: 'aurora',
    description: 'Give your site atmosphere. Design layered WebGPU backgrounds in Aurora Studio and drop them into any site with zero-JS first paint.',
    repoUrl: 'https://github.com/goatsoft/aurora',
    homepageUrl: 'https://aurora.goatsoft.io/',
    language: 'TypeScript',
    stars: 0,
    topics: ['webgpu', 'aurora', 'vue', 'oklch'],
  },
  {
    slug: 'lucy',
    name: 'lucy',
    description: 'A UI and app framework for Roblox, built on Universal Styling.',
    repoUrl: 'https://github.com/goatsoft/lucy',
    homepageUrl: 'https://lucy.goatsoft.io/',
    language: 'Luau',
    stars: 0,
    topics: ['roblox', 'luau', 'ui-framework'],
  },
  {
    slug: 'SwiftHosts',
    name: 'SwiftHosts',
    description: 'A modern native macOS /etc/hosts file manager, built with Swift and SwiftUI.',
    repoUrl: 'https://github.com/goatsoft/SwiftHosts',
    language: 'Swift',
    stars: 0,
    topics: [],
  },
  {
    slug: 'OKLabColorPicker',
    name: 'OKLabColorPicker',
    description: 'Perceptually uniform OKLab & OKLCH color picker component for SwiftUI across macOS, iOS, visionOS, and watchOS. Built-in color harmonies and WCAG contrast evaluation.',
    repoUrl: 'https://github.com/goatsoft/OKLabColorPicker',
    language: 'Swift',
    stars: 1,
    topics: [],
  },
]

export class StaticProjectRepository implements ProjectRepository {
  constructor(private readonly projects: readonly Project[] = SNAPSHOT) {}
  async list(): Promise<readonly Project[]> {
    return this.projects
  }
}
