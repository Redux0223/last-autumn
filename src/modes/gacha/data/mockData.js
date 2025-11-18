const portrait = (file) => new URL(`../../../assets/gacha/characters/${file}`, import.meta.url).href

export const CHARACTERS = [
  {
    id: 'aurora',
    name: 'Aurora Lys',
    nameZh: '\u6781\u5149\u00b7\u8389\u4e1d',
    rarity: 'SSR',
    faction: 'Starborne Vanguard',
    factionZh: '\u661f\u751f\u5148\u9a71',
    tags: ['brave', 'wise', 'polar'],
    summary: 'Polar-light duelist who bends auroras into lances.',
    summaryZh: '\u4ee5\u6781\u5149\u51dd\u6210\u957f\u77db\u7684\u6781\u5730\u51b3\u6597\u8005\u3002',
    portrait: portrait('aurora.png'),
  },
  {
    id: 'noctis',
    name: 'Noctis Vale',
    nameZh: '\u591c\u9611\u00b7\u74e6\u5c14',
    rarity: 'SSR',
    faction: 'Midnight Archive',
    factionZh: '\u5b50\u591c\u5178\u85cf',
    tags: ['mystic', 'wise', 'cipher'],
    summary: 'Cipher-wielding archivist decoding lost constellations.',
    summaryZh: '\u6301\u5bc6\u8bed\u5377\u8f74\u89e3\u8bfb\u5931\u843d\u661f\u5ea7\u7684\u6863\u6848\u5b88\u62a4\u8005\u3002',
    portrait: portrait('noctis.png'),
  },
  {
    id: 'eira',
    name: 'Eira Tidewell',
    nameZh: '\u827e\u62c9\u00b7\u6f6e\u58f0',
    rarity: 'SR',
    faction: 'Tidebound Conservatory',
    factionZh: '\u6f6e\u6c50\u5b66\u9662',
    tags: ['kind', 'mystic', 'brave'],
    summary: 'Melodist healer riding bioluminescent currents.',
    summaryZh: '\u4e58\u7740\u5fae\u5149\u6d0b\u6d41\u6b4c\u5531\u7684\u6f6e\u6c50\u7597\u6108\u5e08\u3002',
    portrait: portrait('eira.png'),
  },
  {
    id: 'kellan',
    name: 'Kellan Stray',
    nameZh: '\u51ef\u5c9a\u00b7\u6d41\u98ce',
    rarity: 'SR',
    faction: 'Freewind Couriers',
    factionZh: '\u81ea\u7531\u98ce\u4f7f',
    tags: ['brave', 'kind', 'skyrunner'],
    summary: 'Sky skater delivering payloads across floating reefs.',
    summaryZh: '\u7a7f\u68ad\u4e8e\u6d6e\u7a7a\u7901\u5c9b\u9012\u9001\u8baf\u606f\u7684\u5929\u9645\u6ed1\u7fd4\u8005\u3002',
    portrait: portrait('kellan.png'),
  },
  {
    id: 'lyra',
    name: 'Lyra Helion',
    nameZh: '\u83b1\u62c9\u00b7\u71a0\u9633',
    rarity: 'SR',
    faction: 'Solsticists',
    factionZh: '\u81f3\u65e5\u540c\u76df',
    tags: ['wise', 'kind', 'solar'],
    summary: 'Solar-etched seer guiding expedition routes.',
    summaryZh: '\u4ee5\u65e5\u8000\u523b\u5370\u7167\u4eae\u8fdc\u5f81\u8f68\u8ff9\u7684\u5148\u5bfc\u5360\u661f\u5e08\u3002',
    portrait: portrait('lyra.png'),
  },
  {
    id: 'thorn',
    name: 'Thorn Kestrel',
    nameZh: '\u68d8\u7fbd\u00b7\u6e38\u96bc',
    rarity: 'R',
    faction: 'Scrapwardens',
    factionZh: '\u5e9f\u589f\u5b88\u536b',
    tags: ['brave', 'scrap', 'rogue'],
    summary: 'Edge-dancer collecting relic shards through derelicts.',
    summaryZh: '\u5728\u5e9f\u589f\u4e2d\u7a7f\u68ad\u641c\u96c6\u9057\u6676\u7684\u950b\u5203\u821e\u8005\u3002',
    portrait: portrait('thorn.png'),
  },
  {
    id: 'mira',
    name: 'Mira Wisp',
    nameZh: '\u7c73\u62c9\u00b7\u5fae\u5149',
    rarity: 'R',
    faction: 'Glimmer Guild',
    factionZh: '\u5fae\u5149\u884c\u4f1a',
    tags: ['kind', 'mystic', 'support'],
    summary: 'Spirit artisan weaving light into protective filigree.',
    summaryZh: '\u5c06\u7075\u5149\u7f16\u7ec7\u6210\u62a4\u76fe\u82b1\u7eb9\u7684\u7075\u827a\u5e08\u3002',
    portrait: portrait('mira.png'),
  },
  {
    id: 'drez',
    name: 'Drez Ironwake',
    nameZh: '\u5fb7\u96f7\u5179\u00b7\u94c1\u6f6e',
    rarity: 'R',
    faction: 'Forgeborn Collective',
    factionZh: '\u94f8\u7075\u4f17\u5320',
    tags: ['brave', 'wise', 'forge'],
    summary: 'Heat-resistant engineer piloting molten rig walkers.',
    summaryZh: '\u9a7e\u9a76\u7194\u5ca9\u673a\u7532\u7684\u8010\u70ed\u5de5\u7a0b\u5e08\u3002',
    portrait: portrait('drez.png'),
  },
  {
    id: 'syl',
    name: 'Sylves Ember',
    nameZh: '\u5e0c\u5c14\u8299\u00b7\u4f59\u70ec',
    rarity: 'R',
    faction: 'Blight Rangers',
    factionZh: '\u51cb\u6797\u6e38\u4fa0',
    tags: ['kind', 'brave', 'scout'],
    summary: 'Forest scout tending luminous wildfire barriers.',
    summaryZh: '\u5b88\u62a4\u6797\u706b\u5c4f\u969c\u7684\u5149\u7130\u65a5\u5019\u3002',
    portrait: portrait('syl.png'),
  },
  {
    id: 'io',
    name: 'Io Bellshade',
    nameZh: '\u4f0a\u6b27\u00b7\u94c3\u5f71',
    rarity: 'SR',
    faction: 'Bellforged Atelier',
    factionZh: '\u949f\u94f8\u5de5\u574a',
    tags: ['mystic', 'wise', 'artisan'],
    summary: 'Dreamclock smith tuning resonant chimes for portals.',
    summaryZh: '\u8c03\u6821\u5171\u9e23\u949f\u97f3\u4ee5\u5524\u9192\u4f20\u9001\u95e8\u7684\u68a6\u949f\u5320\u3002',
    portrait: portrait('io.png'),
  },
]

export const AFFINITY_CONFIG = {
  focusCharacterId: 'aurora',
  level: 3,
  progress: 0.58,
  thresholds: [0.18, 0.36, 0.54, 0.72, 0.88, 1],
  baseRates: {
    SSR: 0.018,
    SR: 0.12,
    R: 0.862,
  },
  targetUp: ['aurora', 'noctis'],
  affinityBoosts: [
    { level: 0, rateUp: 0 },
    { level: 1, rateUp: 0.05 },
    { level: 2, rateUp: 0.08 },
    { level: 3, rateUp: 0.12 },
    { level: 4, rateUp: 0.18 },
    { level: 5, rateUp: 0.24 },
    { level: 6, rateUp: 0.3 },
  ],
  pityRules: {
    softStart: 60,
    softStep: 0.016,
    hardSSR: 90,
    hardTarget: 180,
  },
  counters: {
    sinceSSR: 24,
    sinceTarget: 74,
  },
}

export const DUPLICATE_RULES = {
  shardGain: {
    SSR: 20,
    SR: 10,
    R: 3,
  },
  skillCost: [0, 30, 80, 160, 260, 420],
}

export const INITIAL_LEDGER = {
  shardsByChar: {
    aurora: 25,
    noctis: 12,
    eira: 45,
    kellan: 8,
  },
  skillLevels: {
    aurora: 2,
    noctis: 1,
    eira: 3,
    kellan: 1,
  },
}

const buildCg = (file) => new URL(`../../../assets/gacha/cg/${file}`, import.meta.url).href

export const MEMORY_WORLD_META = {
  'world-xiangfu': {
    name: '暮春·丞相府巷口',
    shortName: '丞相府',
    theme: '巷口夜色与初遇',
  },
  'world-yuhua': {
    name: '盛夏·御花园危机',
    shortName: '御花园',
    theme: '剑光与护念',
  },
  'world-courtyard': {
    name: '半月后·庭院晚灯',
    shortName: '庭院夜灯',
    theme: '玉佩与誓约',
  },
}

export const MEMORY_WORLD_POOLS = {
  'world-xiangfu': [
    {
      cardId: 'qin-guardian-ssr',
      characterId: 'aurora',
      variant: '誓夜守候·秦卫士',
      rarity: 'SSR',
      story: '秦卫士在雨夜巷口重新拾起誓言，愿与你共享隐秘心事。',
      cg: buildCg('qin-ssr.svg'),
    },
    {
      cardId: 'su-healer-sr',
      characterId: 'eira',
      variant: '暗巷护愈·苏晚晚',
      rarity: 'SR',
      story: '苏晚晚用药香驱散夜雾，她记得你当年的微笑。',
      cg: buildCg('su-sr.svg'),
    },
    {
      cardId: 'lantern-boy-r',
      characterId: 'kellan',
      variant: '街灯记录者',
      rarity: 'R',
      story: '提灯少年把今晚的故事写进新的话本。',
      cg: buildCg('lantern-r.svg'),
    },
  ],
  'world-yuhua': [
    {
      cardId: 'qin-shield-sr',
      characterId: 'thorn',
      variant: '护念之盾',
      rarity: 'SR',
      story: '他以自身为盾挡下御花园的第一道剑光。',
      cg: buildCg('qin-shield.svg'),
    },
    {
      cardId: 'assassin-r',
      characterId: 'drez',
      variant: '潜影追迹',
      rarity: 'R',
      story: '潜影刺客在花影中留下斑驳刀光。',
      cg: buildCg('assassin-r.svg'),
    },
    {
      cardId: 'scribe-ssr',
      characterId: 'noctis',
      variant: '星夜记事官',
      rarity: 'SSR',
      story: '宫廷记事官把你的选择写进星象册页。',
      cg: buildCg('scribe-ssr.svg'),
    },
  ],
  'world-courtyard': [
    {
      cardId: 'qin-oath-ssr',
      characterId: 'aurora',
      variant: '玉佩誓约',
      rarity: 'SSR',
      story: '半月后的庭院，秦卫士终于说出口的承诺。',
      cg: buildCg('qin-oath.svg'),
    },
    {
      cardId: 'su-waiting-sr',
      characterId: 'eira',
      variant: '星灯守候',
      rarity: 'SR',
      story: '苏晚晚在石桌上替你留下一杯温茶。',
      cg: buildCg('su-wait.svg'),
    },
    {
      cardId: 'lantern-r',
      characterId: 'kellan',
      variant: '火花见证',
      rarity: 'R',
      story: '提灯小厮亮起第三盏灯，照亮誓言。',
      cg: buildCg('lantern-r2.svg'),
    },
  ],
}

export const INITIAL_MEMORY_PRISMS = [
  {
    id: 'prism-xiangfu-01',
    worldId: 'world-xiangfu',
    rarity: 'SR',
    obtainedAt: Date.now() - 1000 * 60 * 60 * 8,
  },
  {
    id: 'prism-yuhua-01',
    worldId: 'world-yuhua',
    rarity: 'R',
    obtainedAt: Date.now() - 1000 * 60 * 60 * 24,
  },
  {
    id: 'prism-courtyard-ssr',
    worldId: 'world-courtyard',
    rarity: 'SSR',
    obtainedAt: Date.now() - 1000 * 60 * 35,
  },
]

export const INITIAL_MEMORY_COLLECTION = {
  'qin-guardian-ssr': {
    cardId: 'qin-guardian-ssr',
    characterId: 'aurora',
    variant: '誓夜守候·秦卫士',
    rarity: 'SSR',
    depth: 1,
    cg: buildCg('qin-ssr.svg'),
    storyUnlocked: true,
  },
  'su-healer-sr': {
    cardId: 'su-healer-sr',
    characterId: 'eira',
    variant: '暗巷护愈·苏晚晚',
    rarity: 'SR',
    depth: 2,
    cg: buildCg('su-sr.svg'),
    storyUnlocked: true,
  },
}

export const INITIAL_MEMORY_PROGRESS = {
  'world-xiangfu': { total: MEMORY_WORLD_POOLS['world-xiangfu'].length, obtained: 2 },
  'world-yuhua': { total: MEMORY_WORLD_POOLS['world-yuhua'].length, obtained: 0 },
  'world-courtyard': { total: MEMORY_WORLD_POOLS['world-courtyard'].length, obtained: 0 },
}

export const PRISM_DROP_RULES = {
  rates: {
    SSR: 0.08,
    SR: 0.32,
    R: 0.6,
  },
  difficultyBonus: {
    easy: 0,
    normal: 0.08,
    hard: 0.18,
  },
}

export const CHARACTER_MAP = CHARACTERS.reduce((acc, character) => {
  acc[character.id] = character
  return acc
}, {})

export function getLocalizedCharacter(id, locale = 'en') {
  const character = CHARACTER_MAP[id]
  if (!character) {
    return null
  }

  const isZh = locale === 'zh'
  const displayName = isZh && character.nameZh ? character.nameZh : character.name
  const displayFaction = isZh && character.factionZh ? character.factionZh : character.faction
  const displaySummary = isZh && character.summaryZh ? character.summaryZh : character.summary

  return {
    ...character,
    displayName,
    displayFaction,
    displaySummary,
  }
}

export const INITIAL_WALLET = {
  premium: 9600,
}

export const DEFAULT_RESULTS = []
