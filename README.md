# DSH Personalization Plugin（个性化设置插件）

一个动态 [Cordis](https://github.com/) 插件，为 [DeepSeek Harness (DSH)](https://github.com/) 的设置页面新增「个性化」页，支持：

- **自定义指令**：昵称、关于你、回应风格（内置一组一键预设标签），带总开关。
- **记忆**：
  - 开关控制是否启用。
  - 自动从会话消息中用规则（中英文触发词 + 句子切分）识别候选记忆，展示为"待确认建议"，需用户手动"采纳"后才会保存并注入系统提示词。
  - "已保存记忆"列表区分自动识别 / 手动添加来源，可单条删除或清空。
- 所有内容通过 `systemPrompt.section()` 注入到每次模型请求的系统提示词中（自定义指令 order 10，记忆 order 11）。

## 运行方式

该插件不是独立应用，而是一段在 DSH 进程内动态加载的 Cordis Package：

- `host.js` — Host 半区源码（状态存储、`harness.handle` 方法、`session/event` 监听、系统提示词注册）。
- `client.js` — Client 半区源码（浏览器端设置页 UI，`settings.section` 注册，React + 内置 CSS 变量主题）。

### 通过 DSH 加载

在支持 Cordis 动态插件的 DSH 会话中，使用 `cordis_define` 工具，把 `host.js` 内容作为 `code.host`、`client.js` 内容作为 `code.client` 提交，然后用 `cordis_run` 激活即可。两个文件都是"返回一个 Cordis Plugin 的纯 JavaScript 函数体"，不经过 TypeScript/JSX/打包器转译，可直接复制粘贴使用。

```
cordis_define({
  plugin: { kind: "new", idPrefix: "prsnl" },
  name: "个性化设置",
  purpose: "...",
  code: {
    host: "<host.js 内容>",
    client: "<client.js 内容>"
  }
})
```

## 限制

- 状态保存在插件运行时内存中，DSH 进程重启或插件被 `cordis_undefine` 后会清空——这是动态插件本身的性质，不做持久化存储。
- 记忆自动提取使用简单的关键词规则，不调用额外模型；可自行替换为基于 `llm` 服务的语义摘要提取。

## License

MIT
