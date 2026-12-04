/**
 * Roblox ecosystem data: Lucy (our open-source UI and app framework) and the
 * playable experiences built on top of it. @see ADR 0002
 */
export interface RobloxFramework {
  readonly name: string
  readonly tagline: string
  readonly description: string
  readonly highlights: readonly string[]
  readonly docsUrl: string
  readonly repoUrl: string
  readonly pesdeUrl: string
  readonly forestUrl: string
}

export interface RobloxGame {
  readonly slug: 'turf-heist' | 'dance-lab'
  readonly name: string
  readonly genre: string
  readonly tagline: string
  readonly description: string
  readonly playUrl: string
  readonly tags: readonly string[]
}

export interface RobloxShowcase {
  readonly eyebrow: string
  readonly title: string
  readonly lead: string
  readonly framework: RobloxFramework
  readonly games: readonly RobloxGame[]
}

export const ROBLOX_SHOWCASE: RobloxShowcase = {
  eyebrow: 'Roblox',
  title: 'Built with Lucy. Playable on Roblox.',
  lead: 'We build open-source Luau tooling and ship live multiplayer experiences on Roblox, all powered by our own UI and app framework.',
  framework: {
    name: 'Lucy',
    tagline: 'UI and app framework for Roblox',
    description:
      'Themed components, reactive state, and Roblox Universal Styling in one lightweight Luau framework. Menus and HUDs work out of the box across mouse, keyboard, gamepad and touch, with zero Luau running on hover or theme switches.',
    highlights: ['Universal Styling', 'Reactive state', 'Gamepad & touch ready', 'Agent-friendly MCP'],
    docsUrl: 'https://lucy.goatsoft.io',
    repoUrl: 'https://github.com/goatsoft/lucy',
    pesdeUrl: 'https://pesde.dev/packages/goatsoft/lucy',
    forestUrl: 'https://forest.dev/p/roblox/goatsoft/lucy',
  },
  games: [
    {
      slug: 'turf-heist',
      name: 'Turf Heist',
      genre: 'Team Action',
      tagline: 'Two gangs, one vault, street-level chaos',
      description:
        'A fast-paced team heist mode where rival gangs scrap over cash spilling into the streets. Stash loot in your safe, raid the enemy vault, and outgun the competition across multiple maps.',
      playUrl: 'https://www.roblox.com/games/77635845861221',
      tags: ['First & Third Person', 'Teamplay', 'Controller Support', 'Built with Lucy'],
    },
    {
      slug: 'dance-lab',
      name: 'Dance Lab',
      genre: 'Social Rhythm',
      tagline: 'Craft routines, hit the spotlight, crown #1',
      description:
        'A competitive social rhythm and choreography experience for up to 50 dancers. Build custom multi-layer routines from 167+ moves, perform live on a rhythm highway, and vote for the #1 Dancer.',
      playUrl: 'https://www.roblox.com/games/85596257011266',
      tags: ['167+ Dance Moves', 'Live DJ Mixing', '50-Player Venues', 'Built with Lucy'],
    },
  ],
}
