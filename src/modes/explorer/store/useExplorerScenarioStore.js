import { defineStore } from 'pinia'
import worldScenarios from '../data/world-scenarios'
import { useProgressionStore } from '../../../shared/stores/useProgressionStore'

const DEFAULT_INTERVAL = 5000

const resolveBackground = (path) => {
  if (!path) return ''
  const clean = path.replace(/^@?\//, '')
  const fileName = clean.split('/').pop()
  return new URL(`../../../assets/explorer/worlds/${fileName}`, import.meta.url).href
}

const formatTemplate = (template, input) => {
  if (!template) return input
  return template.replace(/{{\s*input\s*}}/gi, input)
}

export const useExplorerScenarioStore = defineStore('ultimate-explorer-scenario', {
  state: () => ({
    worldId: null,
    entries: [],
    pointer: 0,
    chatLog: [],
    background: '',
    autoEnabled: false,
    intervalMs: DEFAULT_INTERVAL,
    awaitingInsert: false,
    pendingPrompt: null,
    finished: false,
    insertIndex: 0,
    nextMessageId: 1
  }),
  getters: {
    hasScenario(state) {
      return Boolean(state.entries.length)
    }
  },
  actions: {
    loadWorld(worldId) {
      const scenario = worldScenarios[worldId] || null
      this.worldId = worldId
      this.entries = scenario ? scenario.entries.map((entry) => ({ ...entry })) : []
      this.pointer = 0
      this.chatLog = []
      this.autoEnabled = false
      this.intervalMs = DEFAULT_INTERVAL
      this.awaitingInsert = false
      this.pendingPrompt = null
      this.finished = false
      this.insertIndex = 0
      this.nextMessageId = 1

      const initialBackground =
        scenario?.initialBackground ||
        this.entries.find((entry) => entry.type === 'background')?.background ||
        ''
      this.background = resolveBackground(initialBackground)

      if (scenario?.intro) {
        this.enqueueMessage({
          role: 'system',
          speaker: '场景导语',
          text: scenario.intro,
          mood: 'intro'
        })
      }

      if (this.entries.length) {
        this.advance(2)
      }
    },
    enqueueMessage({ role, speaker, text, mood, highlight }) {
      this.chatLog.push({
        id: this.nextMessageId++,
        role,
        speaker,
        text,
        mood: mood || 'neutral',
        highlight: Boolean(highlight)
      })
    },
    advance(count = 1) {
      if (this.finished || this.awaitingInsert || !this.entries.length) return false

      let produced = 0
      while (produced < count && this.pointer < this.entries.length) {
        const entry = this.entries[this.pointer]
        this.pointer += 1

        if (entry.type === 'background') {
          if (entry.background) {
            this.background = resolveBackground(entry.background)
          }
          if (entry.text) {
            this.enqueueMessage({
              role: 'system',
              speaker: '背景提示',
              text: entry.text,
              mood: 'background'
            })
          }
          continue
        }

        if (entry.type === 'prompt') {
          this.enqueueMessage({
            role: 'system',
            speaker: '写作提示',
            text: entry.prompt || '轮到你登场了。',
            mood: 'prompt',
            highlight: true
          })
          this.pendingPrompt = entry.hint || entry.prompt || null
          this.awaitingInsert = true
          break
        }

        if (entry.type === 'narration') {
          this.enqueueMessage({
            role: 'narration',
            speaker: entry.speaker || '旁白',
            text: entry.text,
            mood: entry.mood || 'narration'
          })
          produced += 1
          continue
        }

        if (entry.type === 'inner') {
          this.enqueueMessage({
            role: 'inner',
            speaker: entry.speaker || '内心独白',
            text: entry.text,
            mood: entry.mood || 'inner',
            highlight: true
          })
          produced += 1
          continue
        }

        if (entry.type === 'dialogue') {
          this.enqueueMessage({
            role: 'npc',
            speaker: entry.persona ? `${entry.speaker} · ${entry.persona}` : entry.speaker,
            text: entry.text,
            mood: entry.mood || 'neutral'
          })
          produced += 1
          continue
        }

        if (entry.text) {
          this.enqueueMessage({
            role: 'system',
            speaker: entry.speaker || '系统提示',
            text: entry.text,
            mood: entry.mood || 'neutral'
          })
          produced += 1
        }
      }

      if (this.pointer >= this.entries.length && !this.awaitingInsert) {
        this.finished = true
      }

      return produced > 0
    },
    submitInsert(text) {
      const trimmed = text.trim()
      if (!trimmed) return

      this.enqueueMessage({
        role: 'player',
        speaker: '你',
        text: trimmed,
        mood: 'player',
        highlight: true
      })

      const scenario = worldScenarios[this.worldId]
      const responses = scenario?.insertResponses || []
      const response = responses.length ? responses[this.insertIndex % responses.length] : null
      this.insertIndex += 1

      if (response?.template) {
        this.enqueueMessage({
          role: 'npc',
          speaker: response.persona ? `${response.speaker} · ${response.persona}` : response.speaker,
          text: formatTemplate(response.template, trimmed),
          mood: response.mood || 'neutral'
        })
      } else {
        this.enqueueMessage({
          role: 'system',
          speaker: '系统提示',
          text: '崽崽还没想好怎么回应，以后会在完整版里扩展。',
          mood: 'prompt'
        })
      }

      const progression = useProgressionStore()
      progression.addExplorationPoints(1, 'scenario')

      this.pendingPrompt = null
      this.awaitingInsert = false

      if (this.pointer >= this.entries.length) {
        this.finished = true
      } else {
        this.advance(1)
      }
    },
    toggleAuto() {
      const enabled = !this.autoEnabled
      if (enabled && (this.finished || this.awaitingInsert || !this.entries.length)) {
        this.autoEnabled = false
        return
      }
      this.autoEnabled = enabled
    },
    setAutoEnabled(value) {
      this.autoEnabled = Boolean(value)
    },
    setIntervalMs(value) {
      if (!value) return
      this.intervalMs = value
    }
  }
})
