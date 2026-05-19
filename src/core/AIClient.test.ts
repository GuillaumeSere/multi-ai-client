import { describe, expect, it, vi, beforeEach } from "vitest"
import { AIClient } from "./AIClient"

vi.mock("../providers/openai/chat", () => ({
  chatOpenAI: vi.fn(async (apiKey: string, prompt: string) => `mock-chat:${apiKey}:${prompt}`)
}))

vi.mock("../providers/openai/stream", () => ({
  streamOpenAI: vi.fn(async function* (apiKey: string, prompt: string) {
    yield { content: `mock-stream:${apiKey}:${prompt}`, done: false }
    yield { content: "", done: true }
  })
}))

describe("AIClient", () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it("calls the OpenAI chat provider and returns the provider result", async () => {
    const client = new AIClient({
      apiKey: "test-key",
      provider: "openai"
    })

    const result = await client.chat("hello world")

    expect(result).toBe("mock-chat:test-key:hello world")
  })

  it("streams chunks from the OpenAI stream provider", async () => {
    const client = new AIClient({
      apiKey: "stream-key",
      provider: "openai"
    })

    const chunks: Array<{ content: string; done: boolean }> = []
    for await (const chunk of client.stream("stream prompt")) {
      chunks.push(chunk)
    }

    expect(chunks).toEqual([
      { content: "mock-stream:stream-key:stream prompt", done: false },
      { content: "", done: true }
    ])
  })

  it("throws an error for an unsupported provider", async () => {
    const client = new AIClient({
      apiKey: "bad-key",
      provider: "unknown" as any
    })

    await expect(client.chat("hi")).rejects.toThrow("Unsupported provider")
  })
})
