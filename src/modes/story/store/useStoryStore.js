import { defineStore } from 'pinia'
import rawStory from '../data/story.json'
import { getBackground } from '../data/backgroundMap'

const SCRIPT_TYPES = {
  META: 'META',
  NARRATION: 'NARRATION',
  INNER: 'INNER',
  DIALOGUE: 'DIALOGUE',
  PLAYER_PROMPT: 'PLAYER_PROMPT'
}

const AUTO_INTERVAL_MS = 2600

const AUTO_REWRITE_PLACEHOLDER = {
  role: 'SYS',
  speaker: '系统提示',
  text: '占位符：已记录你的改写，等待真实模型响应……',
  highlight: true
}

const PROMPT_INSERTS = [
  {
    sceneId: 'scene-2',
    afterNodeId: 'scene2-node7-dlg2',
    id: 'scene2-player-prompt',
    prompt: '秦无宵伸出手邀请你同行，你会如何回应？',
    defaultText: '我愿意与你并肩。'
  },
  {
    sceneId: 'scene-4',
    afterNodeId: 'scene4-node7-dlg2',
    id: 'scene4-player-prompt',
    prompt: '面对慕容将军的试探，你想留下怎样的承诺？',
    defaultText: '我会守住我们的暗号。'
  },
  {
    sceneId: 'scene-7',
    afterNodeId: 'scene7-node7-dlg2',
    id: 'scene7-player-prompt',
    prompt: '叛军交锋在即，你要给队友怎样的鼓励？',
    defaultText: '今晚就让命运由我们书写。'
  }
]

const story = injectPrompts(rawStory)

const initialBackground =
  story.scenes.find((scene) => scene.meta?.location)?.title ||
  story.scenes[0]?.title ||
  ''

function injectPrompts(data) {
  const scenes = data.scenes.map((scene) => {
    const binds = PROMPT_INSERTS.filter((item) => item.sceneId === scene.id)
    if (!binds.length) return scene
    const nodes = [...scene.nodes]
    binds.forEach((insert) => {
      const index = nodes.findIndex((node) => node.id === insert.afterNodeId)
      const nodePayload = {
        id: insert.id,
        type: SCRIPT_TYPES.PLAYER_PROMPT,
        prompt: insert.prompt,
        defaultText: insert.defaultText
      }
      if (index === -1) {
        nodes.push(nodePayload)
      } else {
        nodes.splice(index + 1, 0, nodePayload)
      }
    })
    return { ...scene, nodes }
  })

  return { ...data, scenes }
}

function mapRole(roleHint, speakerName = '', rawSpeaker = '') {
  if (roleHint) return roleHint
  const source = `${speakerName}${rawSpeaker}`
  if (/秦无宵/.test(source)) return 'QIN'
  if (/慕容/.test(source)) return 'MURONG'
  if (/萧|星纹/.test(source)) return 'XIAO'
  if (/你|我/.test(source)) return 'MC'
  return 'NPC'
}

function messagesFromNode(node) {
  if (!node) return []
  switch (node.type) {
    case SCRIPT_TYPES.META: {
      const text = node.text?.trim()
      if (!text) return []
      return [
        {
          role: 'SYS',
          speaker: '场景提示',
          text: `【${text}】`
        }
      ]
    }
    case SCRIPT_TYPES.NARRATION: {
      const raw = node.text ?? ''
      const cleaned = raw.replace(/^【?旁白：?】?/, '').trim()
      if (!cleaned) return []
      const messages = []
      const regex = /（([^）]+)）/g
      let lastIndex = 0
      let match
      while ((match = regex.exec(cleaned)) !== null) {
        const segment = cleaned.slice(lastIndex, match.index).trim()
        if (segment) {
          messages.push({
            role: 'SYS',
            speaker: '旁白',
            text: segment
          })
        }
        const inner = match[1].trim()
        if (inner) {
          messages.push({
            role: 'INNER',
            speaker: '内心',
            text: inner
          })
        }
        lastIndex = match.index + match[0].length
      }
      const tail = cleaned.slice(lastIndex).trim()
      if (tail) {
        messages.push({
          role: 'SYS',
          speaker: '旁白',
          text: tail
        })
      }
      return messages
    }
    case SCRIPT_TYPES.INNER: {
      const text = node.text?.trim()
      if (!text) return []
      return [
        {
          role: 'INNER',
          speaker: '内心',
          text
        }
      ]
    }
    case SCRIPT_TYPES.DIALOGUE: {
      const speaker = node.speaker || node.originalSpeaker || '???'
      const role = mapRole(node.roleHint, node.speaker, node.originalSpeaker)
      if (role === 'MC') {
        return [
          {
            role: 'SYS',
            speaker: '旁白',
            text: `${speaker}说：“${node.text}”`
          }
        ]
      }
      return [
        {
          role,
          speaker,
          text: node.text
        }
      ]
    }
    default:
      return []
  }
}

function getNextStep(sceneIndex, nodeIndex, backgroundKey) {
  let sIndex = sceneIndex
  let nIndex = nodeIndex
  let bgKey = backgroundKey

  while (true) {
    const scene = story.scenes[sIndex]
    if (!scene) {
      return {
        pointer: { sceneIndex: sIndex, nodeIndex: nIndex },
        backgroundKey: bgKey,
        node: null,
        messages: []
      }
    }

    if (nIndex >= scene.nodes.length) {
      sIndex += 1
      nIndex = 0
      if (story.scenes[sIndex]) {
        bgKey = story.scenes[sIndex].title
        continue
      }
      return {
        pointer: { sceneIndex: sIndex, nodeIndex: nIndex },
        backgroundKey: bgKey,
        node: null,
        messages: []
      }
    }

    const node = scene.nodes[nIndex]
    nIndex += 1

    const messages = node.type === SCRIPT_TYPES.PLAYER_PROMPT ? [] : messagesFromNode(node)
    if (messages.length === 0 && node.type !== SCRIPT_TYPES.PLAYER_PROMPT) {
      continue
    }

    return {
      pointer: { sceneIndex: sIndex, nodeIndex: nIndex },
      backgroundKey: bgKey,
      node,
      messages
    }
  }
}

function createScriptState() {
  return {
    sceneIndex: 0,
    nodeIndex: 0,
    backgroundKey: initialBackground,
    chatLog: [],
    finished: false
  }
}

function createPlayerState() {
  const base = {
    ...createScriptState(),
    awaitingPrompt: false,
    promptMeta: null
  }
  advanceScriptState(base, { steps: 4, stopAtPrompt: true })
  return base
}

function createAutoState() {
  const base = {
    ...createScriptState(),
    enabled: false,
    intervalMs: AUTO_INTERVAL_MS,
    rewriteMode: false
  }
  advanceScriptState(base, { steps: 4 })
  return base
}

function buildPlayerMessage(text) {
  return {
    role: 'MC',
    speaker: '玩家',
    text,
    highlight: true
  }
}

function injectPromptCue(state, node) {
  if (!('awaitingPrompt' in state)) return
  state.awaitingPrompt = true
  state.promptMeta = {
    id: node.id,
    prompt: node.prompt || '写下你的心声',
    defaultInput: node.defaultText || ''
  }
  if (node.prompt) {
    state.chatLog.push({
      role: 'SYS',
      speaker: '指令',
      text: node.prompt,
      highlight: true
    })
  }
}

function advanceScriptState(state, { steps = 1, stopAtPrompt = false } = {}) {
  if (state.finished) return
  let progressed = 0
  while (progressed < steps && !state.finished) {
    const step = getNextStep(state.sceneIndex, state.nodeIndex, state.backgroundKey)
    state.sceneIndex = step.pointer.sceneIndex
    state.nodeIndex = step.pointer.nodeIndex
    state.backgroundKey = step.backgroundKey

    if (!step.node) {
      state.finished = true
      break
    }

    if (step.node.type === SCRIPT_TYPES.PLAYER_PROMPT) {
      if (stopAtPrompt) {
        injectPromptCue(state, step.node)
        break
      }
      continue
    }

    step.messages.forEach((msg) => state.chatLog.push(msg))
    progressed += 1
  }
}

export const useStoryStore = defineStore('ultimate-story', {
  state: () => ({
    player: createPlayerState(),
    auto: createAutoState()
  }),
  getters: {
    playerChatLog: (state) => state.player.chatLog,
    playerBackground: (state) => getBackground(state.player.backgroundKey),
    playerAwaitingPrompt: (state) => state.player.awaitingPrompt,
    playerPromptMeta: (state) => state.player.promptMeta,
    playerHasMore: (state) => !state.player.finished,
    autoChatLog: (state) => state.auto.chatLog,
    autoBackground: (state) => getBackground(state.auto.backgroundKey),
    autoPlaying: (state) => state.auto.enabled,
    autoInterval: (state) => state.auto.intervalMs,
    autoHasMore: (state) => !state.auto.finished
  },
  actions: {
    advancePlayerStep() {
      if (this.player.awaitingPrompt || this.player.finished) return
      advanceScriptState(this.player, { steps: 1, stopAtPrompt: true })
    },
    submitPlayerInput(text) {
      const trimmed = text.trim()
      if (!trimmed || !this.player.awaitingPrompt) return
      this.player.chatLog.push(buildPlayerMessage(trimmed))
      this.player.awaitingPrompt = false
      this.player.promptMeta = null
      advanceScriptState(this.player, { steps: 1, stopAtPrompt: true })
    },
    advanceAutoTick() {
      const auto = this.auto
      if (auto.rewriteMode) {
        auto.chatLog.push(AUTO_REWRITE_PLACEHOLDER)
        auto.enabled = false
        return
      }
      advanceScriptState(auto, { steps: 1 })
      if (auto.finished) {
        auto.enabled = false
      }
    },
    toggleAutoPlayback() {
      this.auto.enabled = !this.auto.enabled
    },
    setAutoPlaying(value) {
      this.auto.enabled = value
    },
    changeAutoInterval(value) {
      this.auto.intervalMs = value
    },
    submitAutoInsert(text) {
      const trimmed = text.trim()
      if (!trimmed) return
      this.auto.chatLog.push(buildPlayerMessage(trimmed))
      this.auto.chatLog.push(AUTO_REWRITE_PLACEHOLDER)
      this.auto.rewriteMode = true
      this.auto.enabled = false
    },
    resumeAutoRewrite() {
      this.auto.rewriteMode = false
    }
  }
})
