
const CSS = `
.dsh-pz-root { display: flex; flex-direction: column; gap: 24px; padding: 4px 2px 32px; }
.dsh-pz-header h2 { margin: 0 0 4px; font-size: 20px; font-weight: 600; color: var(--dsw-alias-label-primary); }
.dsh-pz-desc { margin: 0; font-size: 13px; color: var(--dsw-alias-label-secondary); line-height: 1.5; }
.dsh-pz-error { padding: 10px 12px; border-radius: 8px; background: rgba(220,80,80,0.15); color: var(--dsw-alias-state-error-primary); font-size: 13px; }
.dsh-pz-card { display: flex; flex-direction: column; gap: 10px; padding: 16px; border-radius: 12px; border: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-layer-1); }
.dsh-pz-card-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; }
.dsh-pz-card h3 { margin: 0; font-size: 15px; font-weight: 600; color: var(--dsw-alias-label-primary); }
.dsh-pz-label { font-size: 13px; color: var(--dsw-alias-label-secondary); margin-top: 4px; display: block; }
.dsh-pz-textarea, .dsh-pz-input { width: 100%; box-sizing: border-box; border-radius: 8px; border: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-base); color: var(--dsw-alias-label-primary); padding: 8px 10px; font: inherit; resize: vertical; }
.dsh-pz-textarea:focus, .dsh-pz-input:focus { outline: none; border-color: var(--dsw-alias-brand-primary); }
.dsh-pz-row { display: flex; gap: 8px; align-items: center; }
.dsh-pz-btn { border: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); border-radius: 8px; padding: 6px 14px; font: inherit; cursor: pointer; }
.dsh-pz-btn:hover { border-color: var(--dsw-alias-border-l2); }
.dsh-pz-btn:disabled { opacity: 0.6; cursor: default; }
.dsh-pz-btn-primary { background: var(--dsw-alias-brand-primary); border-color: var(--dsw-alias-brand-primary); color: var(--dsw-alias-bg-base); font-weight: 600; }
.dsh-pz-btn-danger { color: var(--dsw-alias-state-error-primary); }
.dsh-pz-btn-small { padding: 4px 10px; font-size: 12px; }
.dsh-pz-toggle-row { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; }
.dsh-pz-switch { position: relative; display: inline-block; width: 40px; height: 22px; flex: 0 0 auto; }
.dsh-pz-switch input { opacity: 0; width: 0; height: 0; position: absolute; }
.dsh-pz-switch-slider { position: absolute; inset: 0; border-radius: 999px; background: var(--dsw-alias-border-l2); transition: background 0.15s ease; cursor: pointer; }
.dsh-pz-switch-slider::before { content: ''; position: absolute; width: 18px; height: 18px; left: 2px; top: 2px; border-radius: 50%; background: var(--dsw-alias-bg-layer-1); transition: transform 0.15s ease; }
.dsh-pz-switch input:checked + .dsh-pz-switch-slider { background: var(--dsw-alias-brand-primary); }
.dsh-pz-switch input:checked + .dsh-pz-switch-slider::before { transform: translateX(18px); }
.dsh-pz-fields { display: flex; flex-direction: column; gap: 10px; }
.dsh-pz-fields.dsh-pz-disabled { opacity: 0.55; pointer-events: none; }
.dsh-pz-chip-row { display: flex; flex-wrap: wrap; gap: 6px; margin: 2px 0 4px; }
.dsh-pz-chip { border: 1px solid var(--dsw-alias-border-l1); background: var(--dsw-alias-bg-layer-2); color: var(--dsw-alias-label-primary); border-radius: 999px; padding: 4px 12px; font-size: 12px; cursor: pointer; }
.dsh-pz-chip:hover { border-color: var(--dsw-alias-brand-primary); color: var(--dsw-alias-brand-primary); }
.dsh-pz-memory-body { display: flex; flex-direction: column; gap: 14px; padding-top: 10px; border-top: 1px solid var(--dsw-alias-border-l1); margin-top: 4px; }
.dsh-pz-subhead { display: flex; align-items: center; justify-content: space-between; }
.dsh-pz-subhead h4 { margin: 0; font-size: 13px; font-weight: 600; color: var(--dsw-alias-label-primary); }
.dsh-pz-link-btn { border: none; background: transparent; color: var(--dsw-alias-label-secondary); font-size: 12px; cursor: pointer; padding: 0; }
.dsh-pz-link-btn:hover { color: var(--dsw-alias-state-error-primary); }
.dsh-pz-suggestion-list, .dsh-pz-memory-list { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 8px; }
.dsh-pz-suggestion-item { display: flex; flex-direction: column; gap: 8px; padding: 10px 12px; border-radius: 8px; border: 1px dashed var(--dsw-alias-border-l2); background: var(--dsw-alias-bg-base); }
.dsh-pz-suggestion-text { font-size: 13px; color: var(--dsw-alias-label-primary); }
.dsh-pz-suggestion-meta { font-size: 11px; color: var(--dsw-alias-label-secondary); }
.dsh-pz-suggestion-actions { display: flex; gap: 8px; }
.dsh-pz-memory-item { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 8px 10px; border-radius: 8px; background: var(--dsw-alias-bg-layer-2); font-size: 13px; color: var(--dsw-alias-label-primary); }
.dsh-pz-memory-item-main { display: flex; align-items: center; gap: 8px; min-width: 0; }
.dsh-pz-memory-text { overflow-wrap: anywhere; }
.dsh-pz-tag { flex: 0 0 auto; font-size: 11px; padding: 1px 8px; border-radius: 999px; background: var(--dsw-alias-bg-layer-1); color: var(--dsw-alias-label-secondary); }
.dsh-pz-memory-remove { border: none; background: transparent; color: var(--dsw-alias-state-error-primary); cursor: pointer; font-size: 12px; flex: 0 0 auto; }
.dsh-pz-empty { margin: 0; font-size: 13px; color: var(--dsw-alias-label-secondary); }
.dsh-pz-loading { padding: 24px; color: var(--dsw-alias-label-secondary); font-size: 13px; }
`

function relativeTime(ts) {
  const diff = Date.now() - ts
  if (diff < 60000) return '刚刚'
  if (diff < 3600000) return Math.floor(diff / 60000) + ' 分钟前'
  if (diff < 86400000) return Math.floor(diff / 3600000) + ' 小时前'
  return new Date(ts).toLocaleDateString()
}

function PersonalizationSection(props) {
  const [state, setState] = React.useState(null)
  const [nicknameDraft, setNicknameDraft] = React.useState('')
  const [aboutDraft, setAboutDraft] = React.useState('')
  const [styleDraft, setStyleDraft] = React.useState('')
  const [memoryDraft, setMemoryDraft] = React.useState('')
  const [saving, setSaving] = React.useState(false)
  const [error, setError] = React.useState('')

  const applyState = (result, resetDrafts) => {
    setState(result)
    if (resetDrafts) {
      setNicknameDraft(result.nickname)
      setAboutDraft(result.aboutYou)
      setStyleDraft(result.responseStyle)
    }
  }

  React.useEffect(() => {
    let cancelled = false
    host.call('state/get', null).then((result) => {
      if (cancelled) return
      applyState(result, true)
    }).catch((err) => {
      if (!cancelled) setError(String((err && err.message) || err))
    })
    return () => { cancelled = true }
  }, [])

  const call = (method, args, opts) => {
    setError('')
    return host.call(method, args === undefined ? null : args)
      .then((result) => applyState(result, opts && opts.resetDrafts))
      .catch((err) => setError(String((err && err.message) || err)))
  }

  const handleSaveInstructions = () => {
    setSaving(true)
    setError('')
    host.call('instructions/save', { nickname: nicknameDraft, aboutYou: aboutDraft, responseStyle: styleDraft })
      .then((result) => { applyState(result, true); setSaving(false) })
      .catch((err) => { setError(String((err && err.message) || err)); setSaving(false) })
  }

  const handleApplyPreset = (text) => {
    setStyleDraft((prev) => {
      const trimmed = prev.trim()
      if (trimmed.length === 0) return text
      if (trimmed.includes(text)) return prev
      return trimmed + '；' + text
    })
  }

  const handleAddMemory = () => {
    const text = memoryDraft.trim()
    if (text.length === 0) return
    call('memory/add', { text }).then(() => setMemoryDraft(''))
  }

  if (state === null) {
    return React.createElement('div', { className: 'dsh-pz-loading' }, error || '加载中…')
  }

  const suggestions = [...state.suggestions].reverse()
  const memories = [...state.memories].reverse()

  return React.createElement('div', { className: 'dsh-pz-root' },
    React.createElement('div', { className: 'dsh-pz-header' },
      React.createElement('h2', null, '个性化'),
      React.createElement('p', { className: 'dsh-pz-desc' }, '配置自定义指令和记忆，让模型的回复更贴合你的偏好。设置仅在本插件运行期间生效，进程重启后清空。'),
    ),
    error ? React.createElement('div', { className: 'dsh-pz-error' }, error) : null,
    React.createElement('div', { className: 'dsh-pz-card' },
      React.createElement('div', { className: 'dsh-pz-card-header' },
        React.createElement('div', null,
          React.createElement('h3', null, '自定义指令'),
          React.createElement('p', { className: 'dsh-pz-desc' }, '关闭后保留已填内容，但不会注入到模型上下文。'),
        ),
        React.createElement('label', { className: 'dsh-pz-switch' },
          React.createElement('input', {
            type: 'checkbox',
            checked: state.instructionsEnabled,
            onChange: (e) => call('instructions/toggle', { enabled: e.target.checked }),
          }),
          React.createElement('span', { className: 'dsh-pz-switch-slider' }),
        ),
      ),
      React.createElement('div', { className: 'dsh-pz-fields' + (state.instructionsEnabled ? '' : ' dsh-pz-disabled') },
        React.createElement('label', { className: 'dsh-pz-label' }, '怎么称呼你？'),
        React.createElement('input', {
          className: 'dsh-pz-input',
          value: nicknameDraft,
          placeholder: '例如：小明',
          onChange: (e) => setNicknameDraft(e.target.value),
        }),
        React.createElement('label', { className: 'dsh-pz-label' }, '你希望模型了解你的哪些情况？'),
        React.createElement('textarea', {
          className: 'dsh-pz-textarea',
          value: aboutDraft,
          placeholder: '例如：我是一名前端工程师，正在学习 Rust。',
          onChange: (e) => setAboutDraft(e.target.value),
          rows: 3,
        }),
        React.createElement('label', { className: 'dsh-pz-label' }, '你希望模型如何回应？'),
        React.createElement('div', { className: 'dsh-pz-chip-row' },
          state.stylePresets.map((p) => React.createElement('button', {
            key: p.id,
            type: 'button',
            className: 'dsh-pz-chip',
            onClick: () => handleApplyPreset(p.text),
          }, p.label)),
        ),
        React.createElement('textarea', {
          className: 'dsh-pz-textarea',
          value: styleDraft,
          placeholder: '例如：回答简明扼要，多用要点列表，避免寒暄。',
          onChange: (e) => setStyleDraft(e.target.value),
          rows: 3,
        }),
        React.createElement('div', { className: 'dsh-pz-row' },
          React.createElement('button', {
            className: 'dsh-pz-btn dsh-pz-btn-primary',
            onClick: handleSaveInstructions,
            disabled: saving,
          }, saving ? '保存中…' : '保存指令'),
        ),
      ),
    ),
    React.createElement('div', { className: 'dsh-pz-card' },
      React.createElement('div', { className: 'dsh-pz-toggle-row' },
        React.createElement('div', null,
          React.createElement('h3', null, '记忆'),
          React.createElement('p', { className: 'dsh-pz-desc' }, '开启后，模型会根据你在任何会话中说的内容自动识别候选记忆，需你确认后才会保存并用于上下文。'),
        ),
        React.createElement('label', { className: 'dsh-pz-switch' },
          React.createElement('input', {
            type: 'checkbox',
            checked: state.memoryEnabled,
            onChange: (e) => call('memory/toggle', { enabled: e.target.checked }),
          }),
          React.createElement('span', { className: 'dsh-pz-switch-slider' }),
        ),
      ),
      state.memoryEnabled ? React.createElement('div', { className: 'dsh-pz-memory-body' },
        React.createElement('div', null,
          React.createElement('div', { className: 'dsh-pz-subhead' },
            React.createElement('h4', null, '待确认建议（' + suggestions.length + '）'),
            suggestions.length > 0 ? React.createElement('button', {
              className: 'dsh-pz-link-btn',
              onClick: () => call('suggestion/clear'),
            }, '全部忽略') : null,
          ),
          suggestions.length === 0
            ? React.createElement('p', { className: 'dsh-pz-empty' }, '暂无待确认的建议，继续聊天后会自动识别')
            : React.createElement('ul', { className: 'dsh-pz-suggestion-list' },
              suggestions.map((s) => React.createElement('li', { key: s.id, className: 'dsh-pz-suggestion-item' },
                React.createElement('span', { className: 'dsh-pz-suggestion-text' }, s.text),
                React.createElement('span', { className: 'dsh-pz-suggestion-meta' },
                  '来自会话 ' + s.sessionRef + ' · ' + relativeTime(s.createdAt)),
                React.createElement('div', { className: 'dsh-pz-suggestion-actions' },
                  React.createElement('button', {
                    className: 'dsh-pz-btn dsh-pz-btn-primary dsh-pz-btn-small',
                    onClick: () => call('suggestion/accept', { id: s.id }),
                  }, '采纳'),
                  React.createElement('button', {
                    className: 'dsh-pz-btn dsh-pz-btn-small',
                    onClick: () => call('suggestion/dismiss', { id: s.id }),
                  }, '忽略'),
                ),
              )),
            ),
        ),
        React.createElement('hr', { className: 'dsh-pz-divider' }),
        React.createElement('div', null,
          React.createElement('div', { className: 'dsh-pz-subhead' },
            React.createElement('h4', null, '已保存的记忆（' + memories.length + '）'),
            memories.length > 0 ? React.createElement('button', {
              className: 'dsh-pz-link-btn',
              onClick: () => call('memory/clear'),
            }, '清除全部') : null,
          ),
          React.createElement('div', { className: 'dsh-pz-row' },
            React.createElement('input', {
              className: 'dsh-pz-input',
              value: memoryDraft,
              placeholder: '手动添加一条记忆，例如：偏好使用中文回答',
              onChange: (e) => setMemoryDraft(e.target.value),
              onKeyDown: (e) => { if (e.key === 'Enter') handleAddMemory() },
            }),
            React.createElement('button', { className: 'dsh-pz-btn', onClick: handleAddMemory }, '添加'),
          ),
          memories.length === 0
            ? React.createElement('p', { className: 'dsh-pz-empty' }, '暂无记忆')
            : React.createElement('ul', { className: 'dsh-pz-memory-list' },
              memories.map((m) => React.createElement('li', { key: m.id, className: 'dsh-pz-memory-item' },
                React.createElement('div', { className: 'dsh-pz-memory-item-main' },
                  React.createElement('span', { className: 'dsh-pz-tag' }, m.source === 'auto' ? '自动识别' : '手动添加'),
                  React.createElement('span', { className: 'dsh-pz-memory-text' }, m.text),
                ),
                React.createElement('button', {
                  className: 'dsh-pz-memory-remove',
                  onClick: () => call('memory/remove', { id: m.id }),
                }, '删除'),
              )),
            ),
        ),
      ) : null,
    ),
  )
}

return {
  apply(ctx) {
    const slots = ctx.get('slots')
    if (slots === undefined) return
    styles.insert(CSS)
    slots.inject('settings.section', () => slots.register({
      name: 'settings.section',
      id: 'personalization',
      order: 5,
      label: '个性化',
    }, PersonalizationSection))
  },
}
