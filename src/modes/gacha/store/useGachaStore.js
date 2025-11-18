import { defineStore } from 'pinia'
import {
  AFFINITY_CONFIG,
  CHARACTERS,
  INITIAL_MEMORY_COLLECTION,
  INITIAL_MEMORY_PRISMS,
  INITIAL_MEMORY_PROGRESS,
  INITIAL_WALLET,
  MEMORY_WORLD_META,
  MEMORY_WORLD_POOLS,
  PRISM_DROP_RULES
} from '../data/mockData'

const COST_PER_PULL = 180
const MAX_HISTORY = 12
const rarityPools = CHARACTERS.reduce(
  (acc, character) => {
    if (!acc[character.rarity]) {
      acc[character.rarity] = []
    }
    acc[character.rarity].push(character)
    return acc
  },
  { SSR: [], SR: [], R: [] }
)

const focusTargets = new Set(AFFINITY_CONFIG.targetUp || [])
const MAX_AFFINITY_LEVEL =
  AFFINITY_CONFIG.affinityBoosts?.at(-1)?.level ?? AFFINITY_CONFIG.thresholds?.length ?? 6

const PRISM_RARITY_WEIGHT = {
  SSR: 3,
  SR: 2,
  R: 1
}

const cloneCollection = (collection = {}) =>
  Object.entries(collection).reduce((acc, [key, value]) => {
    acc[key] = { ...value }
    return acc
  }, {})

const cloneProgress = (progress = {}) =>
  Object.entries(progress).reduce((acc, [key, value]) => {
    acc[key] = { ...value }
    return acc
  }, {})

const clonePrisms = (prisms = []) => prisms.map((prism) => ({ ...prism }))

const pickRandom = (list = []) => {
  if (!list.length) return null
  const index = Math.floor(Math.random() * list.length)
  return list[index] || null
}

const weightedPick = (weights) => {
  const total = Object.values(weights).reduce((sum, value) => sum + value, 0)
  if (total <= 0) return null
  const roll = Math.random() * total
  let cursor = 0
  for (const [key, value] of Object.entries(weights)) {
    cursor += value
    if (roll <= cursor) {
      return key
    }
  }
  return Object.keys(weights)[0]
}

const progressGainMap = {
  SSR: 0.22,
  SR: 0.12,
  R: 0.05
}

const cardsPerPrism = {
  SSR: 2,
  SR: 1,
  R: 1
}

function normalizeRates(ssrRate, srRate, rRate) {
  const sum = ssrRate + srRate + rRate
  if (sum <= 0) {
    return { SSR: 1, SR: 0, R: 0 }
  }
  return {
    SSR: ssrRate / sum,
    SR: srRate / sum,
    R: rRate / sum
  }
}

function computeAffinityRates(affinity) {
  const baseSSR = AFFINITY_CONFIG.baseRates.SSR
  const baseSR = AFFINITY_CONFIG.baseRates.SR
  const baseR = AFFINITY_CONFIG.baseRates.R
  const boost = AFFINITY_CONFIG.affinityBoosts.find((item) => item.level === affinity.level)?.rateUp || 0
  let ssrRate = baseSSR + boost
  if (affinity.pity >= AFFINITY_CONFIG.pityRules.softStart) {
    const overflow = affinity.pity - AFFINITY_CONFIG.pityRules.softStart + 1
    ssrRate += overflow * (AFFINITY_CONFIG.pityRules.softStep || 0.01)
  }
  if (affinity.pity >= AFFINITY_CONFIG.pityRules.hardSSR - 1) {
    ssrRate = 1
  }
  ssrRate = Math.min(0.8, ssrRate)
  let srRate = baseSR
  let rRate = baseR
  const remainder = Math.max(0, 1 - ssrRate)
  const share = srRate + rRate
  if (share > 0) {
    const ratio = remainder / share
    srRate *= ratio
    rRate *= ratio
  }
  return normalizeRates(ssrRate, srRate, rRate)
}

function buildResultPayload(character, rarity, isFocus) {
  return {
    id: `${character.id}-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    characterId: character.id,
    name: character.nameZh || character.name,
    rarity,
    portrait: character.portrait,
    faction: character.factionZh || character.faction,
    summary: character.summaryZh || character.summary,
    isTarget: isFocus
  }
}

function pickWorldByProgress(progress) {
  const entries = Object.entries(progress)
  if (!entries.length) return null
  const scored = entries.map(([worldId, value]) => {
    const total = value.total || 1
    const obtained = value.obtained || 0
    const ratio = total === 0 ? 0 : obtained / total
    return { worldId, score: ratio }
  })
  scored.sort((a, b) => a.score - b.score)
  return scored[0]?.worldId ?? entries[0][0]
}

export const useGachaStore = defineStore('ultimate-gacha', {
  state: () => ({
    wallet: {
      premium: INITIAL_WALLET.premium
    },
    affinity: {
      focusId: AFFINITY_CONFIG.focusCharacterId,
      level: AFFINITY_CONFIG.level,
      progress: AFFINITY_CONFIG.progress,
      thresholds: [...AFFINITY_CONFIG.thresholds],
      pity: AFFINITY_CONFIG.counters?.sinceSSR ?? 0,
      sinceTarget: AFFINITY_CONFIG.counters?.sinceTarget ?? 0,
      lastResults: []
    },
    lastDraw: null,
    drawHistory: [],
    memory: {
      prisms: clonePrisms(INITIAL_MEMORY_PRISMS),
      selectedPrismId: INITIAL_MEMORY_PRISMS[0]?.id ?? null,
      collection: cloneCollection(INITIAL_MEMORY_COLLECTION),
      worldProgress: cloneProgress(INITIAL_MEMORY_PROGRESS),
      worldMeta: { ...MEMORY_WORLD_META },
      worldPools: { ...MEMORY_WORLD_POOLS },
      lastPlayback: {
        cards: [],
        prism: null,
        timestamp: null
      }
    }
  }),
  getters: {
    focusCharacter: (state) => CHARACTERS.find((item) => item.id === state.affinity.focusId),
    affinityRates: (state) => computeAffinityRates(state.affinity),
    selectedPrism(state) {
      return state.memory.prisms.find((prism) => prism.id === state.memory.selectedPrismId) || null
    },
    prismList(state) {
      return [...state.memory.prisms].sort((a, b) => {
        const weight = (PRISM_RARITY_WEIGHT[b.rarity] || 0) - (PRISM_RARITY_WEIGHT[a.rarity] || 0)
        if (weight !== 0) return weight
        return b.obtainedAt - a.obtainedAt
      })
    },
    worldList(state) {
      return Object.entries(state.memory.worldMeta).map(([id, meta]) => ({
        id,
        name: meta.nameZh || meta.name,
        description: meta.description,
        preview: meta.preview,
        progress: state.memory.worldProgress[id] || { obtained: 0, total: meta.totalCards || 0 }
      }))
    },
    memoryCards(state) {
      return Object.values(state.memory.collection)
    }
  },
  actions: {
    performAffinityDraw(count = 1) {
      const pulls = count === 10 ? 10 : 1
      const cost = COST_PER_PULL * pulls
      if (this.wallet.premium < cost) {
        return { ok: false, reason: 'NO_FUNDS' }
      }
      this.wallet.premium -= cost
      const rates = []
      const results = []
      const summary = { SSR: 0, SR: 0, R: 0, targetHits: 0 }

      for (let i = 0; i < pulls; i += 1) {
        const currentRates = computeAffinityRates(this.affinity)
        rates.push(currentRates)
        const roll = Math.random()
        let rarity
        if (roll < currentRates.SSR) rarity = 'SSR'
        else if (roll < currentRates.SSR + currentRates.SR) rarity = 'SR'
        else rarity = 'R'

        let chosen = pickRandom(rarityPools[rarity])
        const forceTarget =
          rarity === 'SSR' &&
          (this.affinity.sinceTarget + 1 >= (AFFINITY_CONFIG.pityRules.hardTarget || 180))
        if (rarity === 'SSR') {
          const focus = this.focusCharacter || pickRandom(rarityPools.SSR)
          if (forceTarget || (focusTargets.has(focus.id) && Math.random() < 0.7)) {
            chosen = focus
            this.affinity.sinceTarget = 0
          } else if (chosen?.id === this.affinity.focusId) {
            this.affinity.sinceTarget = 0
          } else {
            this.affinity.sinceTarget += 1
          }
          this.affinity.pity = 0
        } else {
          this.affinity.pity += 1
          this.affinity.sinceTarget += 1
        }

        if (!chosen) {
          chosen = pickRandom(CHARACTERS)
        }

        const isFocus = chosen?.id === this.affinity.focusId
        summary[rarity] += 1
        if (isFocus && rarity === 'SSR') {
          summary.targetHits += 1
        }
        this.applyAffinityGain(rarity, isFocus)
        results.push(buildResultPayload(chosen, rarity, isFocus))
      }

      this.affinity.lastResults = results
      this.lastDraw = {
        mode: 'affinity',
        results,
        summary,
        timestamp: Date.now(),
        cost
      }
      this.drawHistory.unshift(this.lastDraw)
      if (this.drawHistory.length > MAX_HISTORY) {
        this.drawHistory = this.drawHistory.slice(0, MAX_HISTORY)
      }

      return { ok: true, results, summary }
    },
    applyAffinityGain(rarity, isFocus) {
      if (!this.affinity) return
      const gain = progressGainMap[rarity] || 0.04
      const bonus = isFocus ? 0.08 : 0
      this.affinity.progress += gain + bonus
      while (this.affinity.progress >= 1 && this.affinity.level < MAX_AFFINITY_LEVEL) {
        this.affinity.progress -= 1
        this.affinity.level += 1
      }
      this.affinity.progress = Math.min(this.affinity.progress, 0.999)
    },
    setSelectedPrism(prismId) {
      if (!prismId) {
        this.memory.selectedPrismId = null
        return
      }
      const exists = this.memory.prisms.find((item) => item.id === prismId)
      if (exists) {
        this.memory.selectedPrismId = prismId
      }
    },
    addCraftedPrism(worldId, rarity) {
      const world = worldId || pickWorldByProgress(this.memory.worldProgress)
      const prismRarity = rarity || weightedPick(PRISM_DROP_RULES?.rates || { SR: 0.3, R: 0.7 })
      const prism = {
        id: `crafted-${world}-${Date.now()}-${Math.random().toString(16).slice(2)}`,
        worldId: world,
        rarity: prismRarity || 'R',
        obtainedAt: Date.now()
      }
      this.memory.prisms.push(prism)
      this.memory.selectedPrismId = prism.id
      return prism
    },
    playSelectedPrism() {
      const prism = this.selectedPrism
      if (!prism) {
        return { ok: false, reason: 'NO_PRISM' }
      }
      const pool = this.memory.worldPools[prism.worldId] || []
      if (!pool.length) {
        return { ok: false, reason: 'EMPTY_POOL' }
      }
      const drawCount = cardsPerPrism[prism.rarity] || 1
      const cards = []
      const available = [...pool]

      for (let i = 0; i < drawCount; i += 1) {
        if (!available.length) break
        const picked = pickRandom(available)
        if (!picked) break
        cards.push({ ...picked })
        const index = available.findIndex((item) => item.cardId === picked.cardId)
        if (index !== -1) {
          available.splice(index, 1)
        }
      }

      this.memory.prisms = this.memory.prisms.filter((item) => item.id !== prism.id)
      if (this.memory.selectedPrismId === prism.id) {
        this.memory.selectedPrismId = this.memory.prisms[0]?.id ?? null
      }

      cards.forEach((card) => this.insertMemoryCard(card, prism.worldId))
      this.memory.lastPlayback = {
        cards,
        prism,
        timestamp: Date.now()
      }
      return { ok: true, cards }
    },
    insertMemoryCard(card, worldId) {
      if (!card?.cardId) return
      const existing = this.memory.collection[card.cardId]
      if (!existing) {
        this.memory.collection[card.cardId] = {
          ...card,
          depth: 1,
          storyUnlocked: true
        }
        this.bumpWorldProgress(worldId)
      } else {
        this.memory.collection[card.cardId] = {
          ...existing,
          depth: (existing.depth || 1) + 1
        }
      }
    },
    bumpWorldProgress(worldId) {
      if (!worldId) return
      if (!this.memory.worldProgress[worldId]) {
        this.memory.worldProgress[worldId] = {
          total: this.memory.worldPools[worldId]?.length || 0,
          obtained: 0
        }
      }
      const entry = this.memory.worldProgress[worldId]
      const total = entry.total || this.memory.worldPools[worldId]?.length || 0
      entry.total = total
      entry.obtained = Math.min(total, (entry.obtained || 0) + 1)
    }
  }
})
