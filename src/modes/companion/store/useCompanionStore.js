import { defineStore } from 'pinia'
import { useProgressionStore } from '@/shared/stores/useProgressionStore'

const now = Date.now()

const initialShadowActivities = [
  {
    id: 'act-1',
    worldName: '暮春·丞相府巷口',
    description: '分身陪其他玩家一起在巷口守夜，顺手帮忙挡了一场风雨。',
    tags: ['reliable', 'gentle'],
    timestamp: now - 1000 * 60 * 45,
  },
  {
    id: 'act-2',
    worldName: '盛夏·御花园危机',
    description: '分身在御花园训练时替队友挨下了一击，被评价“嘴硬心软的护卫”。',
    tags: ['protective', 'tsundere'],
    timestamp: now - 1000 * 60 * 20,
  },
  {
    id: 'act-3',
    worldName: '半月后·庭院晚灯',
    description: '分身替你守到灯火最深处，把你提到的心愿写进小本子里。',
    tags: ['devoted', 'romantic'],
    timestamp: now - 1000 * 60 * 5,
  },
]

const initialSupporters = [
  { id: 'player', name: '你', contribution: 120, isPlayer: true },
  { id: 'fan-1', name: '小纸条', contribution: 96, isPlayer: false },
  { id: 'fan-2', name: '角落灯牌', contribution: 88, isPlayer: false },
  { id: 'fan-3', name: '隔壁应援团', contribution: 72, isPlayer: false },
]

const initialStageFeed = [
  {
    id: 'feed-1',
    text: '[系统] 当前为本地 Demo 排行，仅展示虚构粉丝数据。',
  },
  {
    id: 'feed-2',
    text: '【公屏】小纸条：今天也要让崽崽站在舞台中央。',
  },
]

const shadowJobs = [
  {
    id: 'job-1',
    name: '御花园夜巡',
    description: '分身代替你在御花园巡逻一圈，顺便帮 NPC 收拾残局。',
    epReward: 4,
    worldId: 'world-yuhua',
  },
  {
    id: 'job-2',
    name: '丞相府巷口守候',
    description: '分身在巷口帮忙记录来往人情，为之后的记忆卡准备素材。',
    epReward: 3,
    worldId: 'world-xiangfu',
  },
  {
    id: 'job-3',
    name: '庭院晚灯陪坐',
    description: '分身在庭院替你多坐一会儿，把今晚的故事写进话本。',
    epReward: 5,
    worldId: 'world-courtyard',
  },
]

export const useCompanionStore = defineStore('ultimate-companion', {
  state: () => ({
    activeSubMode: 'A',
    relationshipScore: 0,
    relationshipLevel: 1,
    mood: '今天先从一声问候开始吧？',
    chatLog: [],
    shadowActivities: initialShadowActivities,
    shadowFilterTag: 'all',
    shadowJobs,
    selectedJobIds: [],
    settledEpToday: 0,
    lastSettlementSummary: null,
    supporters: initialSupporters,
    stageFeed: initialStageFeed,
    playerId: 'player',
    playerNickname: '你',
  }),
  getters: {
    relationshipLabel(state) {
      if (state.relationshipLevel >= 3) return '熟悉 Lv.3'
      if (state.relationshipLevel === 2) return '升温 Lv.2'
      return '初识 Lv.1'
    },
    filteredShadowActivities(state) {
      if (state.shadowFilterTag === 'all') return state.shadowActivities
      return state.shadowActivities.filter((item) => item.tags?.includes(state.shadowFilterTag))
    },
    tagSummary(state) {
      const counts = {}
      state.shadowActivities.forEach((item) => {
        ;(item.tags || []).forEach((tag) => {
          counts[tag] = (counts[tag] || 0) + 1
        })
      })
      return Object.entries(counts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 3)
        .map(([tag, count]) => ({ tag, count }))
    },
    availableTags(state) {
      const tags = new Set()
      state.shadowActivities.forEach((item) => {
        ;(item.tags || []).forEach((tag) => tags.add(tag))
      })
      return Array.from(tags)
    },
    sortedSupporters(state) {
      return [...state.supporters].sort((a, b) => b.contribution - a.contribution)
    },
  },
  actions: {
    setSubMode(mode) {
      if (mode !== 'A' && mode !== 'B') return
      this.activeSubMode = mode
    },
    _pushChat(role, text) {
      if (!text) return
      this.chatLog.push({ role, text })
    },
    _recomputeRelationship() {
      const score = this.relationshipScore
      let level = 1
      if (score >= 40) level = 3
      else if (score >= 15) level = 2
      this.relationshipLevel = level
      if (level === 1) {
        this.mood = '还在试探彼此的小心情。'
      } else if (level === 2) {
        this.mood = '和你聊天的频率越来越高了。'
      } else {
        this.mood = '已经习惯把心事先告诉你。'
      }
    },
    sendPrivateMessage(rawText, persona) {
      const text = String(rawText || '').trim()
      if (!text) return
      this._pushChat('Player', text)
      const traits = Array.isArray(persona?.traits) ? persona.traits : []
      let replyCore = '嗯，我记住了。你的心情对我很重要。'
      if (traits.includes('healer-heart')) {
        replyCore = '你最近有按时休息吗？我不想看你熬到太晚。'
      } else if (traits.includes('tsundere-guardian')) {
        replyCore = '别得意，我只是……不想看你一个人扛着。'
      } else if (traits.includes('fate-believer')) {
        replyCore = '总觉得我们的相遇，早就写进命运的册页里了。'
      }
      const prefix = persona?.displayTitle || persona?.name || '崽崽'
      const reply = `${prefix}：${replyCore}`
      this._pushChat('Companion', reply)
      const gain = Math.max(2, Math.min(10, Math.round(text.length / 8)))
      this.relationshipScore += gain
      this._recomputeRelationship()
    },
    setShadowFilter(tag) {
      this.shadowFilterTag = tag || 'all'
    },
    setSelectedJobIds(ids) {
      this.selectedJobIds = Array.isArray(ids) ? [...ids] : []
    },
    settleSelectedJobs() {
      if (!this.selectedJobIds.length) {
        return { ok: false, reason: 'NO_SELECTION' }
      }
      const selected = this.shadowJobs.filter((job) => this.selectedJobIds.includes(job.id))
      const totalEp = selected.reduce((sum, job) => sum + (job.epReward || 0), 0)
      if (totalEp <= 0) {
        return { ok: false, reason: 'NO_REWARD' }
      }
      const progression = useProgressionStore()
      progression.addExplorationPoints(totalEp, 'companion-work')
      this.settledEpToday += totalEp
      this.lastSettlementSummary = {
        jobCount: selected.length,
        totalEp,
        timestamp: Date.now(),
      }
      this.selectedJobIds = []
      return { ok: true, totalEp }
    },
    performSupportAction(kind) {
      const player = this.supporters.find((item) => item.id === this.playerId)
      if (!player) return
      let delta = 0
      if (kind === 'cheer') delta = 3
      else if (kind === 'gift-small') delta = 10
      else if (kind === 'gift-large') delta = 36
      if (!delta) return
      player.contribution += delta
      const labelMap = {
        cheer: '在公屏刷了一行悄悄的「今天也要加油」。',
        'gift-small': '送出了一份小礼物，举起了不起眼的小应援牌。',
        'gift-large': '打包了一整套应援周边，舞台前排灯光都亮了起来。',
      }
      const text = labelMap[kind] || '你为崽崽偷偷应援了一下。'
      this.stageFeed.unshift({
        id: `feed-${Date.now()}-${Math.random().toString(16).slice(2, 8)}`,
        text: `【系统】${text}`,
      })
    },
  },
})
