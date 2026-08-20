
let state = {
  nickname: '',
  aboutYou: '',
  responseStyle: '',
  instructionsEnabled: true,
  memoryEnabled: false,
  memories: [],
  suggestions: [],
}
let nextId = 1
const MAX_MEMORIES = 200
const MAX_SUGGESTIONS = 30

const STYLE_PRESETS = [
  { id: 'concise', label: '简明扼要', text: '回答简明扼要，多用要点列表，避免寒暄。' },
  { id: 'friendly', label: '风趣友好', text: '语气轻松风趣，像朋友一样交流。' },
  { id: 'formal', label: '严谨正式', text: '语气严谨专业，遣词正式，避免口语化表达。' },
  { id: 'encouraging', label: '鼓励支持', text: '多给予积极反馈和鼓励，语气温暖。' },
  { id: 'direct', label: '直接坦率', text: '直接说重点，不绕弯子，必要时指出问题所在。' },
]

const TRIGGER_ZH = ['我是', '我叫', '我在', '我喜欢', '我不喜欢', '我讨厌', '我的名字是', '请记住', '记住', '以后都', '下次记得', '我需要你', '我正在学', '我的职业是', '我住在', '我使用', '叫我']
const TRIGGER_EN = ["i'm ", 'i am ', 'my name is', 'i like', 'i love', 'i prefer', 'i hate', 'i dislike', 'remember that', 'please remember', 'i work as', 'i live in', "i'm learning", 'i am learning', 'i need you to', 'call me']

function splitSentences(text) {
  return text.split(/[\n\u3002\uff01\uff1f.!?]+/).map((s) => s.trim()).filter((s) => s.length > 0)
}

function looksLikeFact(sentence) {
  const lower = sentence.toLowerCase()
  return TRIGGER_ZH.some((p) => sentence.includes(p)) || TRIGGER_EN.some((p) => lower.includes(p))
}

function extractText(content) {
  if (!Array.isArray(content)) return ''
  return content.filter((b) => b && b.type === 'text' && typeof b.text === 'string').map((b) => b.text).join('\n')
}

function extractCandidates(text) {
  const sentences = splitSentences(text)
  const seen = new Set()
  const out = []
  for (const s of sentences) {
    if (s.length < 4 || s.length > 200) continue
    if (!looksLikeFact(s)) continue
    const key = s.toLowerCase()
    if (seen.has(key)) continue
    seen.add(key)
    out.push(s)
    if (out.length >= 3) break
  }
  return out
}

function existingTexts() {
  const set = new Set()
  for (const m of state.memories) set.add(m.text.toLowerCase())
  for (const s of state.suggestions) set.add(s.text.toLowerCase())
  return set
}

function customInstructionsText() {
  if (!state.instructionsEnabled) return ''
  const nickname = state.nickname.trim()
  const about = state.aboutYou.trim()
  const style = state.responseStyle.trim()
  if (nickname.length === 0 && about.length === 0 && style.length === 0) return ''
  const lines = ['Personalization — the user configured these custom instructions for every response:']
  if (nickname.length > 0) lines.push('Preferred way to address the user: ' + nickname)
  if (about.length > 0) lines.push('About the user: ' + about)
  if (style.length > 0) lines.push('Preferred response style: ' + style)
  return lines.join('\n')
}

function memoryText() {
  if (!state.memoryEnabled || state.memories.length === 0) return ''
  const items = state.memories.map((m) => '- ' + m.text).join('\n')
  return 'Personalization — remembered facts about the user (only included because memory is enabled):\n' + items
}

function shortSessionRef(sessionId) {
  if (typeof sessionId !== 'string' || sessionId.length === 0) return ''
  return sessionId.slice(-6)
}

function publicState() {
  return {
    nickname: state.nickname,
    aboutYou: state.aboutYou,
    responseStyle: state.responseStyle,
    instructionsEnabled: state.instructionsEnabled,
    memoryEnabled: state.memoryEnabled,
    memories: state.memories.map((m) => ({ id: m.id, text: m.text, source: m.source, sessionRef: shortSessionRef(m.sessionId), createdAt: m.createdAt })),
    suggestions: state.suggestions.map((s) => ({ id: s.id, text: s.text, sessionRef: shortSessionRef(s.sessionId), createdAt: s.createdAt })),
    stylePresets: STYLE_PRESETS.map((p) => ({ id: p.id, label: p.label, text: p.text })),
  }
}

return {
  apply(ctx) {
    const systemPrompt = ctx.get('systemPrompt')
    if (systemPrompt !== undefined) {
      ctx.effect(() => systemPrompt.section({
        name: 'personalization:custom-instructions',
        order: 10,
        text: () => customInstructionsText(),
      }), 'personalization: custom instructions section')
      ctx.effect(() => systemPrompt.section({
        name: 'personalization:memory',
        order: 11,
        text: () => memoryText(),
      }), 'personalization: memory section')
    }

    ctx.on('session/event', (session, event) => {
      if (!state.memoryEnabled) return
      if (event.type !== 'user/message') return
      const msg = event.data
      if (!msg || !msg.source || msg.source.kind !== 'user') return
      const text = extractText(msg.content)
      if (text.trim().length === 0) return
      const candidates = extractCandidates(text)
      if (candidates.length === 0) return
      const known = existingTexts()
      const fresh = candidates.filter((c) => !known.has(c.toLowerCase()))
      if (fresh.length === 0) return
      const createdAt = Date.now()
      const additions = fresh.map((text) => ({ id: nextId++, text, sessionId: session.id, createdAt }))
      let suggestions = [...state.suggestions, ...additions]
      if (suggestions.length > MAX_SUGGESTIONS) suggestions = suggestions.slice(suggestions.length - MAX_SUGGESTIONS)
      state = { ...state, suggestions }
    })

    harness.handle('state/get', () => publicState())

    harness.handle('instructions/save', (args) => {
      const a = (args && typeof args === 'object') ? args : {}
      state = {
        ...state,
        nickname: typeof a.nickname === 'string' ? a.nickname.slice(0, 100) : state.nickname,
        aboutYou: typeof a.aboutYou === 'string' ? a.aboutYou.slice(0, 4000) : state.aboutYou,
        responseStyle: typeof a.responseStyle === 'string' ? a.responseStyle.slice(0, 4000) : state.responseStyle,
      }
      return publicState()
    })

    harness.handle('instructions/toggle', (args) => {
      const a = (args && typeof args === 'object') ? args : {}
      state = { ...state, instructionsEnabled: Boolean(a.enabled) }
      return publicState()
    })

    harness.handle('memory/toggle', (args) => {
      const a = (args && typeof args === 'object') ? args : {}
      state = { ...state, memoryEnabled: Boolean(a.enabled) }
      return publicState()
    })

    harness.handle('memory/add', (args) => {
      const a = (args && typeof args === 'object') ? args : {}
      const text = typeof a.text === 'string' ? a.text.trim().slice(0, 500) : ''
      if (text.length > 0 && !existingTexts().has(text.toLowerCase())) {
        let memories = [...state.memories, { id: nextId++, text, source: 'manual', createdAt: Date.now() }]
        if (memories.length > MAX_MEMORIES) memories = memories.slice(memories.length - MAX_MEMORIES)
        state = { ...state, memories }
      }
      return publicState()
    })

    harness.handle('memory/remove', (args) => {
      const a = (args && typeof args === 'object') ? args : {}
      const id = a.id
      state = { ...state, memories: state.memories.filter((m) => m.id !== id) }
      return publicState()
    })

    harness.handle('memory/clear', () => {
      state = { ...state, memories: [] }
      return publicState()
    })

    harness.handle('suggestion/accept', (args) => {
      const a = (args && typeof args === 'object') ? args : {}
      const id = a.id
      const suggestion = state.suggestions.find((s) => s.id === id)
      if (suggestion !== undefined) {
        let memories = state.memories
        if (!existingTexts().has(suggestion.text.toLowerCase())) {
          memories = [...memories, { id: nextId++, text: suggestion.text, source: 'auto', sessionId: suggestion.sessionId, createdAt: Date.now() }]
          if (memories.length > MAX_MEMORIES) memories = memories.slice(memories.length - MAX_MEMORIES)
        }
        state = { ...state, memories, suggestions: state.suggestions.filter((s) => s.id !== id) }
      }
      return publicState()
    })

    harness.handle('suggestion/dismiss', (args) => {
      const a = (args && typeof args === 'object') ? args : {}
      const id = a.id
      state = { ...state, suggestions: state.suggestions.filter((s) => s.id !== id) }
      return publicState()
    })

    harness.handle('suggestion/clear', () => {
      state = { ...state, suggestions: [] }
      return publicState()
    })
  },
}
