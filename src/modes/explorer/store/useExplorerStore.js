import { defineStore } from 'pinia'
import worldsData from '../data/worlds.json'
import { useProgressionStore } from '../../../shared/stores/useProgressionStore'

const worldAsset = (path) => {
  if (!path) return ''
  const clean = path.replace(/^@?\//, '')
  const fileName = clean.split('/').pop()
  return new URL(`../../../assets/explorer/worlds/${fileName}`, import.meta.url).href
}

const npcAsset = (path) => {
  if (!path) return ''
  const clean = path.replace(/^@?\//, '')
  const fileName = clean.split('/').pop()
  return new URL(`../../../assets/explorer/npcs/${fileName}`, import.meta.url).href
}

const hydrateWorlds = () =>
  worldsData.map((world) => ({
    ...world,
    previewImage: worldAsset(world.previewImage),
    backgroundImage: worldAsset(world.backgroundImage),
    npcs: world.npcs.map((npc) => ({
      ...npc,
      portrait: npcAsset(npc.portrait)
    }))
  }))

const randomAffectionDelta = () => {
  const deltas = [6, 8, 10, 12]
  return deltas[Math.floor(Math.random() * deltas.length)]
}

export const useExplorerStore = defineStore('ultimate-explorer', {
  state: () => ({
    worlds: hydrateWorlds(),
    currentWorldId: worldsData[0]?.id || null,
    npcStates: {},
    privateChatLog: {},
    refreshMessage: null
  }),
  getters: {
    currentWorld(state) {
      return state.worlds.find((world) => world.id === state.currentWorldId) || state.worlds[0] || null
    },
    currentWorldBackground() {
      return this.currentWorld?.backgroundImage || ''
    },
    currentNpcs() {
      const world = this.currentWorld
      if (!world) return []
      return world.npcs.map((npc) => {
        const state = this.npcStates[npc.id] || { affection: 40, traitsUnlocked: [] }
        return {
          ...npc,
          state
        }
      })
    },
    chatByNpc: (state) => (npcId) => state.privateChatLog[npcId] || []
  },
  actions: {
    ensureNpcState(npcId) {
      if (!this.npcStates[npcId]) {
        this.npcStates[npcId] = {
          affection: 40,
          traitsUnlocked: []
        }
      }
      return this.npcStates[npcId]
    },
    selectWorld(worldId) {
      if (this.currentWorldId === worldId) return
      this.currentWorldId = worldId
      this.refreshMessage = null
    },
    refreshCurrentWorld(mode = 'npc') {
      if (!this.currentWorld) return
      if (mode === 'world') {
        this.worlds = hydrateWorlds().sort(() => Math.random() - 0.5)
        this.currentWorldId = this.worlds[0]?.id || null
        this.npcStates = {}
        this.privateChatLog = {}
        this.refreshMessage = '已在平行宇宙重抽一批世界与 NPC 班底。'
        return
      }
      const index = this.worlds.findIndex((world) => world.id === this.currentWorldId)
      if (index === -1) return
      const target = this.worlds[index]
      const mutated = {
        ...target,
        npcs: mutateNpcLineup(target.npcs)
      }
      mutated.npcs.forEach((npc) => {
        this.npcStates[npc.id] = this.npcStates[npc.id] || { affection: 40, traitsUnlocked: [] }
      })
      this.worlds.splice(index, 1, mutated)
      this.refreshMessage = `已刷新「${target.name}」的 NPC 班底。`
    },
    trainNpc(npcId) {
      const state = this.ensureNpcState(npcId)
      const delta = randomAffectionDelta()
      state.affection = Math.min(100, state.affection + delta)
      if (state.affection >= 85 && !state.traitsUnlocked.includes('专属誓约')) {
        state.traitsUnlocked.push('专属誓约')
      } else if (state.affection >= 60 && !state.traitsUnlocked.includes('心软破防')) {
        state.traitsUnlocked.push('心软破防')
      }
      const progression = useProgressionStore()
      progression.addExplorationPoints(1, 'training')
      return {
        affection: state.affection,
        added: delta,
        unlocked: [...state.traitsUnlocked]
      }
    },
    appendPrivateChat(npc, text) {
      const content = text.trim()
      if (!content) return
      const npcId = npc.id
      if (!this.privateChatLog[npcId]) {
        this.privateChatLog[npcId] = []
      }
      const log = this.privateChatLog[npcId]
      log.push({ role: 'Player', text: content })

      const reply = buildNpcReply(npc, content, this.npcStates[npcId])
      log.push({ role: 'NPC', text: reply })
    }
  }
})

const mutateNpcLineup = (npcs) => {
  const descriptors = ['今日心情记录', '临时便服出勤', '刚从训练场回来', '状态观察中']
  const shuffled = npcs
    .map((npc) => ({ ...npc }))
    .sort(() => Math.random() - 0.5)
    .map((npc, index) => ({
      ...npc,
      baseTraits: [...npc.baseTraits.slice(0, 2), descriptors[index % descriptors.length]]
    }))
  return shuffled
}

const buildNpcReply = (npc, text, state) => {
  const affection = state?.affection || 40
  if (affection > 80) {
    return `${npc.name}低声应了一句：「${text}」。然后把你悄悄拉到自己身侧。`
  }
  if (affection > 60) {
    return `${npc.name}难得多说了几句，语气还算温和："${text}"。你感到气氛慢慢缓下来。`
  }
  return `${npc.name}保持着「${npc.archetype}」的距离，只是淡淡应了一声，把你的话记在心里。`
}
