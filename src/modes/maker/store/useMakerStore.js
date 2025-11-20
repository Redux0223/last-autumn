import { defineStore } from 'pinia'
import makerPresets from '../data/maker-presets.json'
import makerPersonas from '../data/maker-personas.json'
import { useCompanionPersonaStore } from '@/shared/stores/useCompanionPersonaStore'

const MAX_APPEARANCE = 2
const MAX_PERSONALITY = 3

const personaTemplates = {
  'healer-heart': (text) => `【医者碎念】${text || '病人最重要，记得按时吃药，好好休息。'}`,
  'tsundere-guardian': (text) => `【倔强守护】${text || '嘴上说着没关系，危险来了却总挡在你前面。'}`,
  'fate-believer': (text) => `【宿缘信徒】${text || '总觉得我们的相遇，早就写进命运的册页里了。'}`,
  default: (text) => `【崽崽】${text || '我会一直站在你这边。'}`
}

const resolveAvatar = (path) => {
  if (!path) return ''
  const clean = path.replace(/^@?\//, '')
  const fileName = clean.split('/').pop()
  return new URL(`../../../assets/maker/avatars/${fileName}`, import.meta.url).href
}

const personaCatalog = makerPersonas.map((persona) => ({
  ...persona,
  avatar: resolveAvatar(persona.avatar)
}))

export const useMakerStore = defineStore('ultimate-maker', {
  state: () => ({
    presets: makerPresets,
    selectedTraits: {
      appearance: [],
      personality: [],
      customText: ''
    },
    previewAvatarId: makerPresets.appearance[0]?.id || null,
    chatLog: [],
    savedPersonas: [],
    statusMessage: null,
    statusTone: 'info',
    personas: personaCatalog
  }),
  getters: {
    appearanceOptions: (state) => state.presets.appearance,
    personalityOptions: (state) => state.presets.personality,
    matchedPersona(state) {
      if (!state.selectedTraits.appearance.length || !state.selectedTraits.personality.length) {
        return null
      }
      return (
        state.personas.find(
          (persona) =>
            persona.appearance.every((tag) => state.selectedTraits.appearance.includes(tag)) &&
            persona.personality.every((tag) => state.selectedTraits.personality.includes(tag))
        ) || null
      )
    },
    personaSummary(state) {
      const appearanceLookup = Object.fromEntries(
        state.presets.appearance.map((opt) => [opt.id, opt.label || opt.id])
      )
      const personalityLookup = Object.fromEntries(
        state.presets.personality.map((opt) => [opt.id, opt.label || opt.id])
      )
      const parts = [
        ...state.selectedTraits.appearance.map((id) => appearanceLookup[id] || id),
        ...state.selectedTraits.personality.map((id) => personalityLookup[id] || id)
      ]
      if (state.selectedTraits.customText?.trim()) {
        parts.push(state.selectedTraits.customText.trim())
      }
      const persona = this.matchedPersona
      if (persona) {
        return persona.summary
      }
      return parts.length ? parts.join(' · ') : '等待你的设定'
    },
    currentAvatarSrc(state) {
      const persona = this.matchedPersona
      if (persona) {
        return persona.avatar
      }
      const avatarId = state.previewAvatarId || state.selectedTraits.appearance[0]
      const fallback = state.personas.find((entry) => entry.appearance.includes(avatarId)) || state.personas[0]
      return fallback?.avatar || ''
    }
  },
  actions: {
    toggleAppearance(id) {
      const index = this.selectedTraits.appearance.indexOf(id)
      if (index >= 0) {
        this.selectedTraits.appearance.splice(index, 1)
        if (this.previewAvatarId === id) {
          this.previewAvatarId = this.selectedTraits.appearance[0] || this.presets.appearance[0]?.id || null
        }
        this.clearStatus()
        return
      }
      if (this.selectedTraits.appearance.length >= MAX_APPEARANCE) {
        this.setStatus(`外形标签最多选择 ${MAX_APPEARANCE} 项`, 'warning')
        return
      }
      this.selectedTraits.appearance.push(id)
      this.previewAvatarId = id
      this.clearStatus()
    },
    togglePersonality(id) {
      const index = this.selectedTraits.personality.indexOf(id)
      if (index >= 0) {
        this.selectedTraits.personality.splice(index, 1)
        this.clearStatus()
        return
      }
      if (this.selectedTraits.personality.length >= MAX_PERSONALITY) {
        this.setStatus(`性格标签最多选择 ${MAX_PERSONALITY} 项`, 'warning')
        return
      }
      this.selectedTraits.personality.push(id)
      this.clearStatus()
    },
    setCustomText(value) {
      this.selectedTraits.customText = value.slice(0, 120)
    },
    sendChat(rawInput) {
      const text = rawInput.trim()
      if (!text) return
      this.chatLog.push({ role: 'Player', text })

      const persona = this.matchedPersona
      if (persona) {
        const replyText = persona.replyTemplate.replace('{line}', text || '……')
        this.chatLog.push({
          role: 'Zaizai',
          text: replyText,
          meta: { persona: `${persona.name} · ${persona.summary}` }
        })
        return
      }

      const personaId = this.selectedTraits.personality[0]
      const template = personaTemplates[personaId] || personaTemplates.default
      const summary = this.personaSummary
      const reply = template(`我会努力成为那样的「${summary}」。`) || '我会一直陪在你身边。'
      this.chatLog.push({
        role: 'Zaizai',
        text: reply,
        meta: { persona: summary }
      })
    },
    resetChat() {
      this.chatLog = []
    },
    savePersona() {
      const timestamp = new Date().toISOString()
      const persona = this.matchedPersona
      const record = {
        id: `persona-${timestamp}`,
        name: persona?.name || null,
        summary: this.personaSummary,
        avatar: this.currentAvatarSrc,
        traits: JSON.parse(JSON.stringify(this.selectedTraits)),
        savedAt: timestamp,
        personaId: this.matchedPersona?.id || null
      }
      this.savedPersonas.unshift(record)
      this.setStatus(`已保存「${record.summary}」`, 'success')
      const companionPersona = useCompanionPersonaStore()
      companionPersona.setFromMaker(record)
      return record
    },
    setStatus(message, tone = 'info') {
      this.statusMessage = message
      this.statusTone = tone
    },
    clearStatus() {
      this.statusMessage = null
      this.statusTone = 'info'
    }
  }
})
