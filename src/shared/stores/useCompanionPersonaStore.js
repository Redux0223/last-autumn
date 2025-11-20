import { defineStore } from 'pinia'

const defaultPortrait = new URL('../../assets/maker/avatars/谢清弦.png', import.meta.url).href

const DEFAULT_PERSONA = {
  name: '谢清弦',
  displayTitle: '样例崽崽',
  portrait: defaultPortrait,
  summary: '琴声入夜的温润医者',
  traits: ['温柔', '医者'],
  isSample: true,
}

export const useCompanionPersonaStore = defineStore('ultimate-companion-persona', {
  state: () => ({
    boundPersona: null,
  }),
  getters: {
    activePersona(state) {
      if (state.boundPersona) return state.boundPersona
      return DEFAULT_PERSONA
    },
  },
  actions: {
    setBoundPersona(payload) {
      if (!payload) {
        this.boundPersona = null
        return
      }
      const name = payload.name || DEFAULT_PERSONA.name
      const summary = payload.summary || DEFAULT_PERSONA.summary
      const portrait = payload.portrait || payload.avatar || DEFAULT_PERSONA.portrait
      const traits = Array.isArray(payload.traits) ? payload.traits : []

      this.boundPersona = {
        name,
        displayTitle: payload.displayTitle || name,
        summary,
        portrait,
        traits,
        isSample: Boolean(payload.isSample),
      }
    },
    setFromMaker(record) {
      if (!record) {
        this.boundPersona = null
        return
      }
      const traits = record.traits
        ? [
            ...(Array.isArray(record.traits.appearance) ? record.traits.appearance : []),
            ...(Array.isArray(record.traits.personality) ? record.traits.personality : []),
          ]
        : []

      const payload = {
        name: record.name || DEFAULT_PERSONA.name,
        displayTitle: record.displayTitle || record.name || DEFAULT_PERSONA.displayTitle,
        summary: record.summary,
        avatar: record.avatar,
        traits,
        isSample: false,
      }

      this.setBoundPersona(payload)
    },
    clearBoundPersona() {
      this.boundPersona = null
    },
  },
})
