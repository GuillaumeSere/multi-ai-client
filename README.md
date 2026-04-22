# multi-ai-client

A unified AI SDK for JavaScript & TypeScript.

Interact with multiple AI providers using a single clean API:
**OpenAI, Claude (Anthropic), Gemini, and Mistral.**

---

![npm](https://img.shields.io/npm/v/multi-ai-client)
![downloads](https://img.shields.io/npm/dm/multi-ai-client)
![license](https://img.shields.io/npm/l/multi-ai-client)

---

## ✨ Why multi-ai-client?

Every AI provider has a different API:

* different request formats
* different streaming systems
* different authentication methods

👉 `multi-ai-client` solves this by providing **one unified interface** for all providers.

---

## 🚀 Features

* 🤖 Unified API for multiple AI providers
* ⚡ Simple methods: `chat()` and `stream()`
* 🔄 Real-time streaming (AsyncIterator)
* 🧠 Fully TypeScript supported
* 📦 Lightweight and fast
* 🔌 Easily extensible architecture

---

## 📦 Installation

```bash id="q2h3kz"
npm install multi-ai-client
```

---

## ⚡ Quick Start

```ts id="c9p7na"
import { AIClient } from "multi-ai-client"

const ai = new AIClient({
  apiKey: "YOUR_API_KEY",
  provider: "openai"
})

const res = await ai.chat("Explain artificial intelligence simply")
console.log(res)
```

---

## 🔌 Supported Providers

```ts id="v8qk2s"
new AIClient({ apiKey: "KEY", provider: "openai" })
new AIClient({ apiKey: "KEY", provider: "anthropic" })
new AIClient({ apiKey: "KEY", provider: "gemini" })
new AIClient({ apiKey: "KEY", provider: "mistral" })
```

---

## 💬 Chat Example

```ts id="x4n8fd"
const ai = new AIClient({
  apiKey: process.env.OPENAI_KEY!,
  provider: "openai"
})

const response = await ai.chat("Write a short story about AI")
console.log(response)
```

---

## ⚡ Streaming Example

```ts id="t1z7mp"
const ai = new AIClient({
  apiKey: process.env.OPENAI_KEY!,
  provider: "openai"
})

for await (const chunk of ai.stream("Tell me a story about space")) {
  process.stdout.write(chunk.content)
}
```

---

## 🧠 Stream Output Format

Each chunk returned by `stream()` has a consistent format:

```ts id="h2x9cd"
{
  content: "Hello",
  done: false
}
```

Final chunk:

```ts id="p7k3vz"
{
  content: "",
  done: true
}
```

---

## 🔄 Switching Providers

You can switch AI providers instantly:

```ts id="a9m3ql"
const ai = new AIClient({
  apiKey: process.env.API_KEY!,
  provider: "anthropic"
})

const res = await ai.chat("Explain black holes")
```

---

## ⚙️ Options

```ts id="r5d2xn"
await ai.chat("Explain AI", {
  temperature: 0.7,
  maxTokens: 500
})
```

---

## 🏗 Architecture

```text id="k8w3qa"
AIClient
 ├── OpenAI
 ├── Anthropic (Claude)
 ├── Gemini
 └── Mistral
```

Each provider is isolated and independently maintained internally.

---

## 🔮 Roadmap

* Smart retry system
* Rate limiting handling
* Prompt templates
* Plugin system for custom providers
* Token-level streaming parsing
* Caching layer for performance

---

## 🛠 Development

```bash id="n3c9mp"
npm install
npm run build
```

---

## 📄 License

MIT © Guillaume SERE

---

## ⭐ Support

If you like this project, consider starring it on GitHub.
