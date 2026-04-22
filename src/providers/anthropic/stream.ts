import { ChatOptions, StreamChunk } from "../../types"
import { parseSSE } from "../../core/parseSSE"

export async function* streamAnthropic(
  apiKey: string,
  prompt: string,
  options?: ChatOptions
): AsyncGenerator<StreamChunk> {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "claude-3-haiku-20240307",
      stream: true,
      max_tokens: options?.maxTokens || 1024,
      messages: [{ role: "user", content: prompt }]
    })
  })

  const reader = res.body?.getReader()
  if (!reader) throw new Error("No stream")

  for await (const chunk of parseSSE(reader)) {
    const content = chunk?.delta?.text

    if (content) {
      yield {
        content,
        done: false
      }
    }
  }

  yield { content: "", done: true }
}